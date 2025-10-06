import path from 'path';
import { createZip } from '../services/zipService.js';

let zipReady = false;

export async function handleDownload(req, res) {
  try {
    if (!zipReady) {
      await createZip();
      zipReady = true;
    }
    res.download(path.join('downloads', 'unificado.zip'), 'unificado.zip');
  } catch (err) {
    res.status(500).send('Erro ao gerar ZIP: ' + err.message);
  }
}
