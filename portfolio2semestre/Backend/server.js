const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

let disciplinas = [
  { id: 1, nome: 'Engenharia de Software III', status: 'Em Andamento' },
  { id: 2, nome: 'Estrutura de Dados', status: 'Cursada' },
  { id: 3, nome: 'Programação Web', status: 'Em Andamento' },
  { id: 4, nome: 'Banco de Dados', status: 'Cursada' },
];

let projetos = [
  { 
    id: 1, 
    titulo: 'API Semestral: Gráficos de Exportação', 
    descricao: 'Site para consulta de gráficos de exportação dos municípios de São Paulo, usando Python, Flask, Pandas e Collab para a raspagem e visualização de dados do Governo do Brasil.',
    link: 'https://github.com/Giommn/seu-projeto-1',
    tecnologias: ['Python', 'Flask', 'Pandas', 'HTML5', 'CSS3']
  },
  { 
    id: 2, 
    titulo: 'Portfólio Pessoal em Angular', 
    descricao: 'Desenvolvimento de um portfólio single-page application com componentização, roteamento e comunicação com back-end, utilizando as tecnologias mais recentes do Angular.',
    link: 'https://github.com/Giommn/portfolio2semestre',
    tecnologias: ['Angular', 'TypeScript', 'Node.js', 'Express']
  }
];

app.get('/disciplinas', (req, res) => {
  res.json(disciplinas);
});

app.post('/disciplinas', (req, res) => {
  const { nome, status } = req.body;
  if (!nome || !status) {
    return res.status(400).json({ error: 'Nome e status são obrigatórios' });
  }
  const novaDisciplina = {
    id: Date.now(),
    nome,
    status
  };
  disciplinas.push(novaDisciplina);
  res.status(201).json(novaDisciplina);
});

app.put('/disciplinas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, status } = req.body;
  const index = disciplinas.findIndex(d => d.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Disciplina não encontrada' });
  }

  disciplinas[index].nome = nome || disciplinas[index].nome;
  disciplinas[index].status = status || disciplinas[index].status;

  res.json(disciplinas[index]);
});

app.delete('/disciplinas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = disciplinas.findIndex(d => d.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Disciplina não encontrada' });
  }

  disciplinas.splice(index, 1);
  res.status(204).send();
});

app.get('/projetos', (req, res) => {
  res.json(projetos);
});

app.post('/projetos', (req, res) => {
  const { titulo, descricao, link, tecnologias } = req.body;
  if (!titulo || !descricao) {
    return res.status(400).json({ error: 'Título e descrição são obrigatórios' });
  }
  const novoProjeto = {
    id: Date.now(),
    titulo,
    descricao,
    link: link || '#',
    tecnologias: tecnologias || []
  };
  projetos.push(novoProjeto);
  res.status(201).json(novoProjeto);
});

app.put('/projetos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { titulo, descricao, link, tecnologias } = req.body;
  const index = projetos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Projeto não encontrado' });
  }

  projetos[index].titulo = titulo || projetos[index].titulo;
  projetos[index].descricao = descricao || projetos[index].descricao;
  projetos[index].link = link || projetos[index].link;
  projetos[index].tecnologias = tecnologias === undefined ? projetos[index].tecnologias : tecnologias;

  res.json(projetos[index]);
});

app.delete('/projetos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = projetos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Projeto não encontrado' });
  }

  projetos.splice(index, 1);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Servidor back-end rodando em http://localhost:${port}`);
});