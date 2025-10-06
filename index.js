
import express from 'express';
import downloadRoutes from './routes/downloadRoutes.js';
import { extractAndDownload } from './services/extractService.js';
import { createZip } from './services/zipService.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

async function main() {
  console.log('Extraindo e baixando arquivos...');
  const resultados = await extractAndDownload();
  console.log('Arquivos baixados:', resultados);
  try {
    await createZip();
    console.log('ZIP criado com sucesso. Iniciando servidor...');
    app.use('/', downloadRoutes);
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Servidor rodando na porta ${port}`);
    });
  } catch (err) {
    console.error('Falha ao criar ZIP:', err.message);
  }
}

main();