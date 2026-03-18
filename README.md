# Gerenciador de Estoque - React + Vite

Pequeno sistema de controle de produtos construído com React, Vite e Context API.

## 🚀 Visão geral do projeto

- Páginas:
  - `Home`: visão geral e navegação.
  - `Itens`: lista de produtos cadastrados.
  - `Novo Item`: formulário para criar produtos.
  - `Editar Item`: formulário para editar produto existente.
  - `Individual Item`: visualização detalhada de um item.

- Componentes:
  - `Header`: cabeçalho e navegação.
  - `ItemsTable`: tabela de itens.
  - `Card`: cards de item.
  - `DeleteButton`: botão de exclusão.

- Layouts:
  - `RootLayout`: estrutura base do app.
  - `ItemLayout`: layout de item.

- Contexto:
  - `StockContext`: estado global de estoque com funções de CRUD.

- Roteamento:
  - `router/router.jsx` usa `react-router-dom` para navegação entre as páginas.

## 🛠️ Tecnologias utilizadas

- React 18
- Vite
- React Router DOM
- Context API
- CSS simples (`styles.css`)
- ESLint (configuração básica do template)

## 📦 Recursos implementados

- Listar itens de estoque.
- Criar novo item com validação simples.
- Editar item existente.
- Excluir item.
- Navegação entre páginas.

## ▶️ Como rodar localmente

1. Instalar dependências:

```bash
npm install
```

2. Iniciar servidor de desenvolvimento:

```bash
npm run dev
```

3. Abrir `http://localhost:5173` no navegador.

## 🧪 Scripts disponíveis

- `npm run dev`: servidor de desenvolvimento.
- `npm run build`: gera build para produção.
- `npm run preview`: serve build de produção local.

## 📌 Estrutura relevante

- `src/main.jsx`: boot do React.
- `src/app.jsx`: componente principal.
- `src/router/router.jsx`: configura as rotas.
- `src/contexts/StockContext.jsx`: lógica de estado/CRUD.
- `src/pages`: telas do app.
- `src/components`: componentes reutilizáveis.

## 💡 Melhorias futuras

- Persistência com localStorage ou API.
- Validação de formulários robusta.
- Autenticação de usuários.
- Filtragem e busca de itens.
- Mensagens de feedback (toast/snackbar).

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
