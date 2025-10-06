
# 🚀 Extração, Download e Compactação de Arquivos

Este projeto é uma aplicação **Node.js + Express**, que realiza **extração automática de arquivos via Puppeteer**, faz o **download dos arquivos** encontrados e gera um **arquivo ZIP unificado** disponível para download.

---

## 📦 Tecnologias Utilizadas

* **Node.js 18+**
* **Express 5**
* **Axios**
* **Puppeteer**
* **Archiver**
* **Dotenv**
* **Nodemon (dev)**

---

## ⚙️ Pré-requisitos

Antes de iniciar, certifique-se de ter instalado:

* **Node.js** versão **18 ou superior**
* **npm** (ou **yarn**, se preferir)

---

## 🧩 Instalação

1. **Clone o repositório:**

```bash
git clone https://github.com/CamiloMeassiMacoris/omnis-teste-extra-o.git
```

2. **Acesse a pasta do projeto:**

```bash
cd omnis-teste-extra-o
```

3. **Instale as dependências:**

```bash
npm install
```

4. **Configure as variáveis de ambiente:**

Crie um arquivo `.env` na raiz com base no exemplo fornecido:

```bash
cp env-example .env
```

O conteúdo padrão é:

```bash
PORT="3003"
```

---

## 🚀 Executando o Projeto

### Ambiente de Desenvolvimento

Para iniciar o servidor com **atualização automática** via Nodemon:

```bash
npm run dev
```

A aplicação fará automaticamente:

1. A **extração dos links** do site `http://omnissolucoes.com/teste3/`
2. O **download dos arquivos PDF**
3. A **criação do arquivo ZIP consolidado**
4. O **início do servidor Express**

Após isso, o servidor ficará disponível em:

👉 [http://localhost:3003/download](http://localhost:3003/download)

Este endpoint permite baixar o arquivo **unificado.zip**.

---

### Execução Manual (sem Nodemon)

```bash
node index.js
```

---

## 🧱 Estrutura de Pastas

```bash
desafio3/
├── env-example              # Exemplo de variáveis de ambiente
├── index.js                 # Ponto de entrada principal
├── package.json             # Dependências e scripts
│
├── controllers/
│   └── downloadController.js  # Controlador responsável pelo endpoint /download
│
├── routes/
│   └── downloadRoutes.js      # Rotas da API
│
└── services/
    ├── downloadService.js     # Serviço responsável pelo download de arquivos
    ├── extractService.js      # Serviço que faz scraping com Puppeteer
    └── zipService.js          # Serviço que cria o arquivo ZIP unificado
```

---

## 🧠 Fluxo de Execução

1. O script principal (`index.js`) inicia o processo de **extração** e **download**.
2. Após o download, é criado o arquivo `downloads/unificado.zip`.
3. O servidor Express é iniciado.
4. O endpoint `GET /download` permite baixar o ZIP final.

---

## 🧰 Scripts Disponíveis

| Comando         | Descrição                                    |
| --------------- | -------------------------------------------- |
| `npm install`   | Instala todas as dependências do projeto     |
| `npm run dev`   | Inicia o servidor em modo desenvolvimento    |
| `node index.js` | Executa o servidor manualmente (modo normal) |

---

