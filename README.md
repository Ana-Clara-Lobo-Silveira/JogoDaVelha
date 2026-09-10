# 🎮 Jogo da Velha - React & Vite

Este projeto é uma versão refatorada, moderna e estilizada do tradicional **Jogo da Velha**, desenvolvida como parte do curso Técnico em Desenvolvimento de Sistemas. A aplicação toma como base o tutorial oficial do React[cite: 1, 2], evoluindo sua arquitetura com boas práticas de componentização, imutabilidade de estado, acessibilidade e estilização modular.

---

## 🎯 Objetivo do Projeto

Refatorar e expandir a aplicação do tutorial oficial do React[cite: 1, 2], aplicando princípios de:
- **Clean Code** e separação de responsabilidades (SRP).
- **Design System** escalável com **CSS Modules** e **Metodologia BEM**.
- Imutabilidade de dados e gerenciamento de estado com o hook `useState`.
- Estruturação de componentes no padrão de módulos isolados.
- HTML Semântico e boas práticas de Acessibilidade (a11y).
- Melhoria da Experiência do Usuário (UX/UI) através de modais interativos, série de vitórias e modo escuro.

---

## 🛠️ Tecnologias Utilizadas

- **React:** Biblioteca para construção da interface baseada em componentes.
- **Vite:** Ferramenta de build rápida para desenvolvimento Front-end moderno.
- **CSS Modules:** Isolamento de escopo visual por componente (`.module.css`).
- **Variáveis CSS:** Centralização do Design System e temas (Light/Dark).
- **SweetAlert2:** Biblioteca para emissão de modais e notificações assíncronas.
- **JavaScript (ES6+):** Lógica da aplicação, funções utilitárias e manipulação imutável de arrays.
- **HTML5 Semântico:** Estrutura acessível e bem definida.

---

## 🧱 Estrutura dos Componentes e Execução do projeto

A aplicação segue estritamente a organização por **módulos isolados**, separando cada componente e seu estilo exclusivo em uma pasta própria:

```text
src/
├── components/
│   ├── Board/
│   │   ├── Board.jsx         # Renderiza a grade 3x3 e aplica a trava de posições
│   │   └── Board.module.css  # Estilos isolados do tabuleiro
│   ├── Game/
│   │   ├── Game.jsx          # Orquestrador global (placar, turnos, histórico e alertas)
│   │   └── Game.module.css   # Estilos isolados do contêiner e placar
│   └── Square/
│       ├── Square.jsx        # Célula individual (Dumb Component)
│       └── Square.module.css # Estilos isolados dos botões/casas
├── utils/
│   └── calculateWinner.js    # Função pura de verificação de vitória (DRY)
├── App.jsx                   # Ponto de entrada que carrega o componente Game
├── index.css                 # Variáveis do Design System e reset global
└── main.jsx                  # Renderização da raiz do React

---

## ⚙️ Como baixar e executar o projeto localmente

### Pré-requisitos
Certifique-se de ter o **Node.js** (versão 18 ou superior) instalado em sua máquina.

### Passo a passo

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/Ana-Clara-Lobo-Silveira/JogoDaVelha.git
