# EquipControl com Backend/API + Banco SQLite

Sistema de controle de equipamentos (cadastro, movimentações e cautelas). Esta versão mantém o visual e as funções do HTML original, mas agora salva os dados em um banco SQLite através de uma API Node.js.

> **Banco de exemplo vazio.** O `data/equipcontrol.sqlite` publicado neste repositório não tem equipamentos, movimentações, cautelas nem logs, só os usuários de demonstração abaixo. Cadastre seus próprios dados depois de entrar.

## Como rodar

1. Instale o Node.js no computador/servidor.
2. Abra o terminal dentro desta pasta.
3. Rode:

```bash
npm install
npm start
```

4. Acesse no navegador:

```text
http://localhost:3000
```

## Login

O banco de exemplo vem com três usuários de demonstração, todos com a mesma senha:

| Usuário | Perfil | Senha |
|---|---|---|
| `admin` | Administrador | `teste123` |
| `operador` | Operador | `teste123` |
| `viewer` | Visualizador | `teste123` |

> **Atenção:** essas senhas são públicas. Use-as só para testar e **troque-as** (ou crie novos usuários e remova esses) antes de usar o sistema com dados reais ou de deixá-lo acessível na rede.

## Onde os dados ficam salvos

O banco fica em:

```text
data/equipcontrol.sqlite
```

Mesmo fechando o navegador, os cadastros continuam salvos nesse banco.

Para fazer backup, copie esse arquivo com o sistema fechado. Para começar do zero, feche o sistema e substitua o arquivo pelo banco vazio deste repositório.

## Idealizadores e atualizações

Atualizações de layout e apresentação dos dados por **Gabriel Eugênio** e **Maiara Junia**.

## Observação importante

Esta versão resolve o problema de persistência dos cadastros, mas **não é segura para uso em produção**: as senhas ficam salvas em texto puro no banco e o login não é validado pelo servidor. Para uso com vários usuários reais, o próximo passo recomendado é melhorar a segurança: login pelo backend, senhas criptografadas (hash) e permissões validadas no servidor.
