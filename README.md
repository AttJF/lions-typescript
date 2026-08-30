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
