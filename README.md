# Pokédex React

Aplicação web para consultar os 151 primeiros Pokémon, com busca, paginação, página de detalhes e tema claro ou escuro. Os dados vêm da [PokeAPI](https://pokeapi.co/).

**Acesse online:** https://pokedex-react-o.netlify.app

## Telas

| Desktop | Mobile |
|---|---|
| <img src="docs/desktop.png" alt="Pokédex no computador" width="600"> | <img src="docs/mobile.png" alt="Pokédex no celular" width="200"> |

## Funcionalidades

- Listagem com busca por nome e paginação
- Página de detalhes por rota dinâmica
- Estados de carregamento, erro e busca sem resultado
- Tema claro e escuro salvo no `localStorage`
- Layout responsivo

## Tecnologias

React, Vite, React Router, Tailwind CSS, Context API e PokeAPI.

## Como rodar localmente

É preciso ter o Node.js instalado (versão 20.19 ou superior, ou 22.12 ou superior).

```bash
git clone https://github.com/maickfiquene/pokedex-react.git
cd pokedex-react
npm install
npm run dev
```

Para gerar a versão de produção: `npm run build`.

## Deploy

O arquivo `vercel.json` (Vercel) e o `public/_redirects` (Netlify) direcionam todas as rotas para o `index.html`, para que links diretos não retornem 404.

## Estrutura de pastas

```
src/
├── components/  # peças reutilizáveis
├── contexts/    # tema da aplicação
├── hooks/       # useTheme e useRequisicao
├── pages/       # uma tela para cada rota
└── services/    # comunicação com a API
```

## Reflexão

### Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?

Um projeto publicado mostra que a pessoa consegue levar uma aplicação até o fim, e não apenas escrever trechos de código. Quem avalia pode usar o resultado no navegador, sem instalar nada. A documentação mostra cuidado e capacidade de comunicação, importantes no trabalho em equipe.

O README costuma ser o primeiro contato porque o GitHub o exibe na página inicial do repositório. Em pouco tempo, ele permite entender o que o projeto faz, como ele é e quais tecnologias usa, e decidir se vale a pena olhar o código. Um repositório sem explicação exige mais esforço e pode ser ignorado.
