# Controle de estacionamento em React

Desafio 2 da unidade curricular de Desenvolvimento Web.

**Autor** Carlos Pereira Azevedo

## Funcionalidades

- Cadastro de reservas com os dados do veículo, do proprietário e da vaga.
- Listagem e remoção de reservas.
- Consulta das vagas livres entre as 20 vagas do estacionamento.
- Confirmação do cadastro por pop-up e registro dos dados no console.
- Persistência das reservas no navegador com `localStorage`.

## Como executar

Com Node.js e npm instalados, abra um terminal na pasta do projeto e execute:

```bash
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. No PowerShell do Windows, você também pode usar `npm.cmd ci` e `npm.cmd run dev`.

Para gerar a versão de distribuição, execute `npm run build`.

## Organização do código

- `src/App.jsx` define o menu e as rotas com React Router.
- `src/pages/` contém as telas de cadastro, reservas e vagas disponíveis.
- `src/hooks/useReservas.js` concentra o estado, o armazenamento e as operações de reserva.
- `src/estilos.css` reúne os estilos das telas.

## Apoio no desenvolvimento

Desenvolvi o projeto com apoio do ChatGPT nas explicações, na revisão do código e na identificação de erros. Realizei os testes no navegador.