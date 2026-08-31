# CRUD de usuários

Sistema CRUD simples desenvolvido com Express e TypeScript. A aplicação permite listar, buscar, criar, atualizar e remover usuários.

As operações sobre os usuários foram organizadas na classe `UserService`, enquanto o servidor cuida das requisições, respostas e códigos HTTP.

O projeto também possui um logger middleware, executado em todas as rotas. Ele registra no terminal o horário, o método HTTP e a URL de cada requisição antes de liberar a continuação do fluxo com `next()`.

```text
[2026-08-30T18:00:00.000Z] GET /users
```

Para executar:

```bash
npm install
npm run dev
```

As capturas de tela dos testes ficam separadas na pasta `prints`.

## Respostas

**Breve explicação: por que centralizar erros melhora a API?**

Centralizar erros melhora a API, pois várias classes diferentes fazem chamadas dos mesmos tipos de erros. Então, em futuras implementações ou refatorações do código, ter os erros concentrados em um único ponto torna o acesso a eles mais fácil e menos confuso.

**Breve explicação: diferença entre validação de tipo e regra de negócio.**

A validação de tipo é utilizada para garantir que os tipos de dados enviados estejam de acordo com o planejado, para não existirem, por exemplo, atributos sendo passados como `string` quando deveriam ser `number`. Isso parece pequeno e trivial no começo, porém, quando tratamos valores como listas ou objetos que necessitam de vários atributos com relações entre si, torna-se mais importante.

Já o uso de regras de negócio estipula como as operações devem ser realizadas fora do escopo puramente computacional. Tendo em vista que, em tese, boa parte do que é englobado como erro pelas regras de negócio não é necessariamente um erro computacional, mas sim um erro considerando a forma como foi planejado o sistema que o desenvolvedor está criando.
