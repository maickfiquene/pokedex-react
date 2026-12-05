# Catálogo com React Router

Aplicação de múltiplas páginas feita com React, Vite, React Router e Tailwind CSS.

## Rotas

| Rota | Página |
|---|---|
| `/` | Home |
| `/itens` | Listagem |
| `/item/:id` | Detalhes |

As páginas compartilham um `Layout` com NavBar fixa e rodapé, exibidas no lugar do `<Outlet />`.

## Como executar

```bash
npm install
npm run dev
```

## Reflexão

### Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA com React Router?

No **roteamento tradicional**, cada página é um documento HTML. Ao clicar em um link, o navegador faz uma nova requisição ao servidor, descarta a página atual e carrega a próxima do zero. O estado em JavaScript se perde, a menos que seja guardado em algum lugar.

Em uma **SPA**, o navegador carrega um único HTML. O React Router intercepta a navegação, altera a URL pela History API e troca apenas os componentes exibidos, sem recarregar a página. A navegação fica mais fluida, o estado pode ser mantido e partes como a NavBar não precisam ser carregadas novamente.

A SPA também tem desvantagens: o carregamento inicial pode ser maior, ela depende de JavaScript, o SEO pode exigir cuidados extras e o servidor precisa devolver o `index.html` para qualquer rota, para que o acesso direto ou a atualização da página funcionem.
