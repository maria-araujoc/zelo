import { createServer } from 'http';

// Importações principais
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import express from 'express';

// Corrige __dirname e __filename para módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Importa as rotas das entidades
import pacienteRoute from '../routes/PacienteRoutes.js';
import enfermeiroRoute from '../routes/EnfermeiroRoutes.js';
import tecnicoRoute from '../routes/TecnicoRoutes.js';
import familiarRoute from '../routes/FamiliarRoutes.js';
// Se existir uma rota principal (routes/route.js), descomente:
// import mainRoute from '../routes/route.js';

const app = express();

// Configurações básicas
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Caminhos de diretórios (views e arquivos estáticos)
app.use(express.static(join(__dirname, '../public')));
app.set('views', join(__dirname, '../views'));

// ✅ Rota inicial (vem ANTES das outras)
app.get('/', (req, res) => {
  res.render('index'); // Exibe views/index.ejs
});

// Rotas principais
// Se tiver routes/route.js, use isso em vez da linha acima:
// app.use('/', mainRoute);

app.use(pacienteRoute);
app.use(enfermeiroRoute);
app.use(tecnicoRoute);
app.use(familiarRoute);

// Inicializa o servidor
app.listen(3001, () => {
  console.log('Servidor rodando em http://localhost:3001');
});

// Exporta para uso no Vercel
export default app;
