import puppeteer from 'puppeteer';
import { downloadFile } from './downloadService.js';

export async function extractAndDownload() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  try {
    await page.goto('http://omnissolucoes.com/teste3/', { timeout: 20000 });
    const options = await page.$$eval('li', options => options.map(option => option.textContent));
    const configs = await page.$$eval('li > a', options => options.map(option => option.getAttribute('codigo')));
    const links = await page.$$eval('li > a', options => options.map(option => option.getAttribute('href')));
    const arquivos = links.map((link, index) => ({
      nome: (options[index]?.trim().replace(/\s+/g, '_') || `arquivo_${index}`) + '.pdf',
      url: link.startsWith('http') ? link : `http://omnissolucoes.com/teste3/${link}`,
      codigo: configs[index] || '',
    }));
    const resultados = [];
    for (const arquivo of arquivos) {
      const sucesso = await downloadFile(arquivo.nome, arquivo.url);
      resultados.push({ ...arquivo, sucesso });
    }
    return resultados;
  } catch (err) {
    console.error('Erro na extração:', err.message);
    return [];
  } finally {
    await browser.close();
  }
}
