# TE na Prática – Site Recriado em React

Site institucional da TE na Prática recriado em React, pronto para deploy no Vercel.

## Estrutura

```
te-na-pratica/
├── public/
│   └── index.html
├── src/
│   ├── App.js       ← Todos os componentes
│   ├── App.css      ← Todos os estilos
│   └── index.js     ← Entry point
├── package.json
├── vercel.json
└── .gitignore
```

## Como subir no Vercel

### Opção 1 – Via GitHub (recomendado)

1. Crie um repositório no GitHub e envie os arquivos:
   ```bash
   git init
   git add .
   git commit -m "feat: site TE na Prática em React"
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
   git push -u origin main
   ```
2. Acesse [vercel.com](https://vercel.com) → **Add New Project**
3. Conecte o repositório GitHub
4. O Vercel detecta automaticamente como Create React App
5. Clique em **Deploy** ✅

### Opção 2 – Via Vercel CLI

```bash
npm install -g vercel
cd te-na-pratica
npm install
vercel
```

## Rodando localmente

```bash
cd te-na-pratica
npm install
npm start
```

Acesse: http://localhost:3000
