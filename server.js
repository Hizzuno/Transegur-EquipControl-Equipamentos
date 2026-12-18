const express = require('express');
const path = require('path');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3000;
const dbPath = path.join(__dirname, 'data', 'equipcontrol.sqlite');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS app_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    data TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

const defaultState = {
  users: [
    { id: 1, login: 'admin', senha: 'Trans@3219', nome: 'Administrador', perfil: 'admin', ativo: true },
    { id: 2, login: 'operador', senha: 'op123', nome: 'Operador TI', perfil: 'operador', ativo: true },
    { id: 3, login: 'viewer', senha: 'view123', nome: 'Visualizador', perfil: 'visualizador', ativo: true }
  ],
  eq: [],
  mv: [],
  ca: [],
  logs: [],
  ctr: 1000
};

function getState() {
  const row = db.prepare('SELECT data FROM app_state WHERE id = 1').get();
  if (!row) return defaultState;
  try {
    return { ...defaultState, ...JSON.parse(row.data) };
  } catch (error) {
    console.error('Estado salvo inválido. Retornando padrão.', error);
    return defaultState;
  }
}

function saveState(state) {
  const cleanState = {
    users: Array.isArray(state.users) ? state.users : defaultState.users,
    eq: Array.isArray(state.eq) ? state.eq : [],
    mv: Array.isArray(state.mv) ? state.mv : [],
    ca: Array.isArray(state.ca) ? state.ca : [],
    logs: Array.isArray(state.logs) ? state.logs : [],
    ctr: Number.isFinite(Number(state.ctr)) ? Number(state.ctr) : 1000
  };

  db.prepare(`
    INSERT INTO app_state (id, data, updated_at)
    VALUES (1, @data, @updated_at)
    ON CONFLICT(id) DO UPDATE SET
      data = excluded.data,
      updated_at = excluded.updated_at
  `).run({
    data: JSON.stringify(cleanState),
    updated_at: new Date().toISOString()
  });

  return cleanState;
}

app.use(express.json({ limit: '50mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, database: dbPath });
});

app.get('/api/state', (req, res) => {
  res.json(getState());
});

app.post('/api/state', (req, res) => {
  try {
    const saved = saveState(req.body || {});
    res.json({ ok: true, totals: {
      equipamentos: saved.eq.length,
      movimentacoes: saved.mv.length,
      cautelas: saved.ca.length,
      usuarios: saved.users.length,
      logs: saved.logs.length
    }});
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, error: 'Erro ao salvar no banco de dados.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`EquipControl rodando em http://localhost:${PORT}`);
  console.log(`Banco SQLite: ${dbPath}`);
});
