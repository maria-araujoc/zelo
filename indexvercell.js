import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { createServer } from 'http';
import routes from '../routes/route.js'; // Rotas principais

const app = express();

// Configurações básicas
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Caminhos de diretórios
const __filename = fileURLToPath(import.meta.url);
const _dirname = dirname(_filename);

// Configuração de arquivos estáticos e views
app.use(express.static(join(__dirname, '../public')));
app.set('views', join(__dirname, '../views'));

// Rotas
app.use(routes);

// Inicialização do servidor
app.listen(3001, () => {
  console.log('Servidor rodando em http://localhost:3001');
});

// Exporta o handler compatível com Vercel
export default app;