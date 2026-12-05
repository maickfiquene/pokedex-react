# Pokédex React

Projeto final (entrega parcial): uma Pokédex que consome a [PokeAPI](https://pokeapi.co/).

## Tecnologias

React, Vite, React Router, Tailwind CSS e Context API.

## Como executar

```bash
npm install
npm run dev
```

## Escopo

Já implementado:

- [x] Layout com Header, Footer e `Outlet`
- [x] Páginas Home, Pokédex, Detalhes e Sobre
- [x] Listagem e detalhes vindos da API
- [x] Estados de carregamento e erro
- [x] Tema claro e escuro salvo no `localStorage`

Próximos passos:

- [ ] Busca por nome
- [ ] Paginação da lista
- [ ] Favoritos
- [ ] Deploy

## Estrutura de pastas

```
src/
├── components/  # peças reutilizáveis (Button, Card, Header, Footer, Layout)
├── contexts/    # tema da aplicação
├── hooks/       # useTheme e useRequisicao
├── pages/       # uma tela para cada rota
└── services/    # comunicação com a API
```

## Reflexão

### Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?

Cada pasta passa a ter uma responsabilidade. As páginas representam as rotas e organizam a tela; os componentes são peças que podem ser usadas em várias páginas; os serviços concentram a comunicação com a API.

Isso facilita encontrar o código e fazer mudanças. Se o endereço da API mudar, a alteração fica no serviço, sem mexer nas telas. Um ajuste no `Card` vale para todos os lugares que o usam. Também fica mais fácil testar as partes separadamente e trabalhar em equipe com menos conflitos.

Sem essa separação, os arquivos tendem a crescer, o código se repete e uma pequena mudança pode afetar várias partes do projeto.
