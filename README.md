# 🏆 Copa do Mundo 2026 — Front-end com API

## 📌 Sobre o projeto

Este projeto consiste em uma aplicação web desenvolvida com HTML, CSS e JavaScript puro (Vanilla JS) que consome uma API real da Copa do Mundo de 2026.

O objetivo principal é exibir informações atualizadas sobre o campeonato, como seleções, grupos, partidas e estádios, além de demonstrar boas práticas de desenvolvimento front-end, incluindo:

* Consumo de API com autenticação (JWT)
* Manipulação do DOM
* Tratamento de erros
* Organização de código
* Uso de Inteligência Artificial como apoio no desenvolvimento

---

## 🎯 Objetivo

Criar uma interface interativa que permita ao usuário visualizar dados reais da Copa do Mundo 2026 de forma clara e organizada, consumindo diretamente a API fornecida no desafio.

---

## ⚙️ Tecnologias utilizadas

* HTML
* CSS
* JavaScript (Vanilla JS)
* API REST (worldcup2026)

---

## 🔌 API utilizada

* Base URL: https://worldcup26.ir
* Documentação: https://worldcup26.ir/api-docs/

### 🔐 Autenticação

A API utiliza **JWT (JSON Web Token)**.
Para acessar os dados, é necessário:

1. Fazer cadastro via Insomnia
2. Obter o token
3. Usar o token nas requisições

---

## 📊 Funcionalidades

* Listagem de seleções
* Visualização de grupos
* Exibição de partidas
* Consulta de estádios
* Interface dinâmica com JavaScript
* Mensagens de erro quando a API falha

---

## ⚠️ Tratamento de erros

O sistema trata erros como:

* Falha de conexão
* Token inválido (401)
* API indisponível
* Timeout

Exibindo mensagens claras ao usuário sem travar a aplicação.

---

## 📁 Estrutura do projeto

```
📦 DESAFIO-COPA
 ┣ 📂 css
 ┃ ┣ style.css
 ┣ 📂 js
 ┃ ┣ api.js          
 ┃ ┣ app.js   
 ┃ ┣ script.js   
 ┃ ┗ ui.js          
 ┣ index.html
 ┣ README.md
 ┣ prompts.md
 ┗ token
```

---

## ▶️ Como executar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/emy-nascimento07/worldcup2026
```
2. Abra a pasta do projeto

3. Abra o arquivo `index.html` no navegador com Live

---

## 💡 Observações

* O projeto roda localmente (não precisa de deploy)
* É necessário um token válido da API
* Não foram utilizados frameworks, conforme exigido

---

## 👨‍💻 Autores
Emilly Raíssa Nascimento <br>
Lívia Oliveira Martins Matos <br>
Vinícius de Oliveira Silva

Projeto desenvolvido para o desafio da Copa do Mundo 2026.
