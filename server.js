require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conexão com o MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Conectado ao MongoDB!'))
  .catch((err) => console.error('Erro ao conectar no MongoDB:', err));

// Schema e Model do Jogo
const JogoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  plataforma: { type: String, required: true },
  genero: { type: String, required: true },
  status: { type: String, default: 'Quero Jogar' }
}, { timestamps: true });

const Jogo = mongoose.model('Jogo', JogoSchema);

// Rota de teste
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Jogos funcionando!' });
});

// CREATE - Cadastrar jogo
app.post('/jogos', async (req, res) => {
  try {
    const novoJogo = await Jogo.create(req.body);
    res.status(201).json(novoJogo);
  } catch (error) {
    res.status(400).json({ erro: 'Erro ao cadastrar jogo', detalhes: error.message });
  }
});

// READ - Listar todos os jogos
app.get('/jogos', async (req, res) => {
  try {
    const jogos = await Jogo.find().sort({ createdAt: -1 });
    res.json(jogos);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar jogos' });
  }
});

// UPDATE - Atualizar jogo
app.put('/jogos/:id', async (req, res) => {
  try {
    const jogoAtualizado = await Jogo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!jogoAtualizado) return res.status(404).json({ erro: 'Jogo não encontrado' });
    res.json(jogoAtualizado);
  } catch (error) {
    res.status(400).json({ erro: 'Erro ao atualizar jogo' });
  }
});

// DELETE - Remover jogo
app.delete('/jogos/:id', async (req, res) => {
  try {
    const jogoRemovido = await Jogo.findByIdAndDelete(req.params.id);
    if (!jogoRemovido) return res.status(404).json({ erro: 'Jogo não encontrado' });
    res.json({ mensagem: 'Jogo removido com sucesso' });
  } catch (error) {
    res.status(400).json({ erro: 'Erro ao remover jogo' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});