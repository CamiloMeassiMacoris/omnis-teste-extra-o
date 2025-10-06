import { createWriteStream } from 'fs';
import fs from 'fs/promises';
import path from 'path';
import archiver from 'archiver';

export async function createZip(zipPath = 'downloads/unificado.zip') {
  try {
    const output = createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });
    archive.pipe(output);
    const files = await fs.readdir('downloads');
    for (const file of files) {
      if (file === 'unificado.zip') continue;
      archive.file(path.join('downloads', file), { name: file });
    }
    await archive.finalize();
    return zipPath;
  } catch (err) {
    console.error('Erro ao criar ZIP:', err.message);
    throw err;
  }
}
