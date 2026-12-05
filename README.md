# Buscador de Pokémon em React

Aplicação feita com React, Vite e Tailwind CSS que consome a [PokeAPI](https://pokeapi.co/).

## Funcionalidades

- Busca por nome ou número
- Estados de carregamento, erro, sucesso e não encontrado
- Botão para limpar a busca
- Exemplo carregado ao abrir a página

## Como executar

```bash
npm install
npm run dev
```

## Reflexão

### Por que o `useEffect` é o local ideal para chamadas de API?

A renderização de um componente deve apenas calcular a interface. Uma chamada de API é um efeito colateral. Se ela fosse feita direto no corpo do componente, rodaria a cada renderização e, ao atualizar o estado, poderia gerar um ciclo infinito.

O `useEffect` roda depois da renderização, e o array de dependências controla quando ele se repete. A função de cleanup permite cancelar uma requisição que não é mais necessária.

Ele é indicado para buscas ligadas à exibição do componente, como a carga inicial. Quando a busca vem de uma ação do usuário, como o envio de um formulário, o melhor lugar é a própria função do evento. Este projeto usa os dois casos.

### Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?

O `fetch` só rejeita a Promise quando a requisição não se completa, como em uma falha de conexão. O `try/catch` captura esse caso quando usado com `await`.

Respostas como 404 ou 500 não geram erro sozinhas. Por isso é preciso checar `response.ok`, que só é verdadeiro para status de 200 a 299, e lançar um erro para cair no `catch`. Neste projeto o 404 é tratado antes, para mostrar a tela de "não encontrado" em vez de um erro genérico.
