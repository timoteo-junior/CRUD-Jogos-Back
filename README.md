# API Catálogo de Jogos (Backend)

API REST desenvolvida em Node.js, Express e Mongoose para gerenciamento de uma lista de jogos (CRUD completo).

## Tecnologias
- Node.js
- Express
- MongoDB / Mongoose
- Cors e Dotenv

## Como rodar o projeto

1. Clone o repositório e entre na pasta:
```bash
git clone [https://github.com/SEU-USUARIO/api-jogos-backend.git](https://github.com/SEU-USUARIO/api-jogos-backend.git)
cd api-jogos-backend
```

2. Instale as dependências:
```bash
npm install
```

3. Crie um arquivo `.env` na raiz do projeto baseado no `.env.example` e adicione sua URL de conexão do MongoDB:
```env
MONGO_URI=sua_string_de_conexao_mongodb
PORT=3000
```

4. Inicie o servidor:
```bash
npm start
```

## Endpoints disponíveis
- `GET /jogos` - Lista todos os jogos
- `POST /jogos` - Cadastra um novo jogo
- `PUT /jogos/:id` - Atualiza um jogo existente
- `DELETE /jogos/:id` - Remove um jogo