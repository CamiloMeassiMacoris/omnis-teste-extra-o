import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';

export const downloadFile = async (nomeArquivo, url, retries = 2) => {
  await fs.mkdir('downloads', { recursive: true });
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await axios.get(url, {
        responseType: 'arraybuffer',
        timeout: 10000
      });
      if (response.status !== 200) {
        throw new Error(`HTTP ${response.status}`);
      }
      await fs.writeFile(path.join('downloads', nomeArquivo), response.data);
      console.log(`Arquivo salvo: downloads/${nomeArquivo}`);
      return true;
    } catch (err) {
      console.error(`Erro ao baixar ${url} (tentativa ${attempt + 1}): ${err.message}`);
      if (attempt === retries) return false;
    }
  }
};
