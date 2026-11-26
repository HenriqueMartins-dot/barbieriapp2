const express = require('express'); 
const cors = require('cors'); 
const path = require('path');
const os = require('os');

const router = require('./routers/routers');
const CriancasController = require('./controllers/criancas');

const app = express(); 
const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:3000,http://127.0.0.1:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const localAddresses = new Set(
  Object.values(os.networkInterfaces())
    .flat()
    .filter((address) => address && address.family === 'IPv4')
    .map((address) => address.address)
);

function isLocalDevelopmentOrigin(origin) {
  try {
    const url = new URL(origin);
    return url.protocol === 'http:'
      && url.port === '3000'
      && (url.hostname === os.hostname()
        || url.hostname.toLowerCase() === os.hostname().toLowerCase()
        || localAddresses.has(url.hostname));
  } catch {
    return false;
  }
}

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || isLocalDevelopmentOrigin(origin)) {
      callback(null, true);
      return;
    }
    callback(null, false);
  },
}));
app.use(express.json()); 

// Configura o Express para servir arquivos estáticos da pasta 'public'
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

app.use(router);

// Adicionando a rota de status
app.get('/status', (req, res) => {
  res.json({ message: 'API funcionando corretamente' });
});


const porta = Number(process.env.API_PORT || 3001);

CriancasController.inicializarTabela()
    .then(() => {
        app.listen(porta, '0.0.0.0', () => {
            console.log(`Servidor iniciado na porta ${porta}`);
        });
    })
    .catch((error) => {
        console.error('Erro ao preparar a tabela de contagem de crianças:', error);
        process.exitCode = 1;
    });

app.get('/', (request, response) => {
    response.send('teste 6');
});
