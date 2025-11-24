# Bike Sampa - Encontre sua Rota 🚴‍♀️

![Bike Sampa](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![Linguagem](https://img.shields.io/badge/linguagem-javascript-blue)
![Tecnologia](https://img.shields.io/badge/tecnologia-front--end-green)

Uma aplicação web simples para ajudar ciclistas a encontrar e filtrar rotas de bicicleta na cidade de São Paulo. O projeto permite buscar rotas por texto e filtrar por nível de dificuldade.

## 📜 Índice

- [Visão Geral](#-visão-geral)
- [Funcionalidades](#-funcionalidades)
- [Como Executar](#-como-executar)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Autor](#-autor)

## 🖼️ Visão Geral

![imagem](image.png)

A interface principal consiste em uma barra de busca, um filtro de dificuldade e uma lista de cards, onde cada card representa uma rota de bicicleta com suas principais informações.

## ✨ Funcionalidades

- **Busca Dinâmica:** Pesquise rotas por nome ou descrição.
- **Filtragem por Dificuldade:** Selecione um nível (fácil, intermediário, difícil) para refinar os resultados.
- **Listagem de Rotas:** Visualize as rotas em cards informativos, contendo:
  - Nome da Rota
  - Distância
  - Nível de Dificuldade
  - Descrição
- **Link para Detalhes:** Cada rota possui um link externo para mais informações.

## 🚀 Como Executar

Este é um projeto estático (front-end puro) e não requer um servidor complexo ou instalação de dependências.

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/juanaja18/imersao-dev-ciclovias-sp
    ```
2.  **Navegue até a pasta do projeto:**
    ```bash
    cd seu-repositorio
    ```
3.  **Abra o arquivo `index.html`** no seu navegador de preferência.

E pronto! A aplicação estará funcionando.

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica da página.
- **CSS3:** Estilização, layout flexbox e design responsivo.
- **JavaScript (ES6+):** Manipulação do DOM, lógica de busca, filtragem e consumo de dados locais.
- **JSON:** Os dados das rotas são armazenados em um arquivo `data.json` e carregados dinamicamente.

## 📁 Estrutura do Projeto

```
/
├── index.html          # Arquivo principal da aplicação.
├── data.json           # Armazena os dados das ciclovias.
├── README.md           # Documentação do projeto.
├── image.png           # Imagem de demonstração da interface.
└── assets/
    ├── css/style.css   # Folha de estilos para a página.
    └── js/script.js    # Código JavaScript para interatividade.
```


## 👤 Autor

**Juliana**

- Github: @juanaja18
- LinkedIn: https://www.linkedin.com/in/juliana-anaja-39a0ab329/
