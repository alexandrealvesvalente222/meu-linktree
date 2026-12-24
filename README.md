# Meu Linktree

Página profissional de links para a bio do Instagram, com currículo, trabalho, pesquisa e o Masterset.

## Rodar localmente

```bash
npm install
npm run dev
```

O Vite mostra o endereço local, em geral `http://localhost:5173`.

## Conteúdo

Textos, links e listas ficam em `src/content.js`.

A foto de perfil está em `public/foto.jpg`. Para trocar, substitua esse arquivo.

## Build

```bash
npm run build
npm run preview
```

A pasta `dist` é o site estático.

## Publicar no Railway

1. Envie este projeto para um repositório no GitHub.
2. No [Railway](https://railway.com/dashboard), crie um projeto e escolha **Website**.
3. Conecte o repositório.
4. O Railway detecta o Vite, executa `npm run build` e publica a pasta `dist`.
5. Gere o domínio público `*.up.railway.app` e use esse endereço na bio do Instagram.

Não é necessário servidor Node em produção. As rotas `/curriculo`, `/trabalho`, `/pesquisa` e `/masterset` usam URLs limpas.

Se o serviço for criado como aplicação comum em vez de Website, use:

- Build command: `npm run build`
- Start command: deixe o Railway servir os arquivos estáticos, ou publique como Website
- Output directory: `dist`
