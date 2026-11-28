# Victoria Finance — Backend
API REST acadêmica de movimentações financeiras. Node.js, Express e Mongoose.

## Executar
1. Instale Node.js 22 e crie um cluster MongoDB Atlas, usuário de banco e libere seu IP em Network Access.
2. Copie `.env.example` para `.env` e substitua MONGODB_URI pela conexão real do Atlas (inclua o banco victoria_finance). Não publique a senha.
3. Execute `npm install` e `npm start`.
4. Abra http://localhost:3000 para verificar a API.

## Rotas
- GET /transactions: listar
- POST /transactions: cadastrar
- PUT /transactions/:id: editar
- DELETE /transactions/:id: excluir

Exemplo JSON: `{"description":"Mercado","amount":5000,"type":"expense","category":"Alimentação","date":"2026-11-28"}`. O valor é armazenado em centavos. Use income para receita e expense para despesa.

Projeto de demonstração sem autenticação; não exponha publicamente nem use dados financeiros reais.
