# Registro de Uso de Inteligência Artificial — Grupo 8

## 1. Estruturação da Arquitetura Base do Projeto
- **Data:** 16/06/2026
- **Contexto do Prompt:** Fornecemos o edital do Desafio da Copa do Mundo 2026 contendo as especificações da API (JWT) e os critérios de avaliação (organização, tratamento de erro, vanilla JS).
- **Prompt Utilizado:** *"atue como um profissional em js, css e html [copiado o texto completo do edital]"*
- **O que a IA sugeriu:** Uma arquitetura de software modular dividindo o projeto em `js/api.js` (para isolar o Fetch e os tokens), `js/components.js` (com funções puras para criar elementos HTML reutilizáveis) e `app.js` para controle de estado e manipulação do DOM. Também forneceu estilos base em CSS moderno usando Custom Properties.
- **O que mudamos/rejeitamos e por quê:** Aceitamos a estrutura modular proposta porque ela evita duplicação de cabeçalhos de autenticação nas requisições futuras e facilita a divisão de tarefas entre os membros do grupo (um pode focar em estilizar tabelas em `components.js` enquanto outro programa a lógica em `app.js`). Ajustamos o token fornecido para virar uma constante de configuração.

## 2. Criação da Estrutura do README
* **Data:** 16/06/2026
* **Contexto do Prompt:** Precisávamos criar um README claro e organizado para explicar o funcionamento do projeto, conforme exigido no edital do desafio.
* **Prompt Utilizado:** *"crie um README.md explicativo para um projeto em HTML, CSS e JavaScript que consome uma API com autenticação JWT"*
* **O que a IA sugeriu:** Uma estrutura de README contendo seções como descrição do projeto, objetivo, tecnologias utilizadas, explicação da API, funcionalidades, estrutura de pastas e instruções de execução. Também sugeriu o uso de linguagem clara e organizada para facilitar o entendimento de qualquer pessoa que acesse o repositório.
* **O que mudamos/rejeitamos e por quê:** Adaptamos o conteúdo para refletir exatamente o que foi desenvolvido no projeto, removendo partes genéricas e simplificando algumas explicações para deixar o README mais direto e objetivo.

## 3. Refatoração Modular e Criação da Lógica de Abas
- **Data:** 16/06/2026
- **Contexto do Prompt:** Enviamos a estrutura inicial separada do grupo apontando problemas de escopo no botão de refresh e a necessidade de adicionar a visualização das Tabelas de Classificação.
- **Prompt Utilizado:** *"atue como um profissional em programação... faça tudo como foi pedido no escopo [enviado arquivos atuais]"*
- **O que a IA sugeriu:** A centralização das renderizações no contêiner dinâmico `#app-content`, remoção de atributos inline de eventos (`onclick`) que falham ao utilizar ES6 Modules, substituição por seletores nativos do DOM no script de inicialização (`js/app.js`) e mapeamento do endpoint `/get/groups` para montar tabelas dinâmicas em HTML estruturado.
- **O que mudamos/rejeitamos e por quê:** Adotamos a solução integral porque ela resolveu o bug silencioso onde as funções exportadas do `ui.js` não podiam ser lidas de forma global pelo HTML e garantiu o cumprimento do requisito de alternância de telas requisitado implicitamente nas ideias de interface do desafio.

## 4. Consolidação de Interface Avançada, Ajuste de Escopo de Módulos e Mitigação do Promise.all
- **Data:** 16/06/2026
- **Contexto do Prompt:** Enviamos os novos layouts criados com Central de Partidas, sistema de buscas e filtros por grupo, solicitando a unificação do código com tratamento individual de erros por requisição.
- **Prompt Utilizado:** *"me dê os passos para que a api funcione baseada no escopo que te mandei, além disso, revise os arquivos e me alerte sobre possíveis falhas... me mande os arquivos já prontos"*
- **O que a IA sugeriu:** Romper com a lógica vulnerável do `Promise.all` em bloco único substituindo por chamadas em blocos `try/catch` independentes para cada endpoint, impedindo que uma falha isolada (ex: estádios fora do ar) derrube a aplicação inteira. Além disso, mapeou todos os eventos dinamicamente eliminando erros de compilação inline no ecossistema modular.
- **O que mudamos/rejeitamos e por quê:** Mantivemos toda a proposta de segurança, ajustando apenas o tempo de debounce implícito e mantendo as estruturas CSS em custom variables idênticas às propostas visuais do grupo.

- **Prompt Geral** Atue como um Engenheiro Frontend Senior, especialista em UI/UX e referenciado mundialmente por criar as interfaces mais fluidas, modernas e visualmente impressionantes do mercado. Seu objetivo é me ajudar a construir o melhor projeto frontend da minha vida, superando todas as expectativas de uma atividade acadêmica/profissional. Aqui está o contexto e os requisitos da minha atividade: Para este projeto, você deve adotar as seguintes diretrizes de qualidade extrema: 1. ARQUITETURA E TECNOLOGIA: - Use as melhores práticas de mercado (seja com React, Vue, ou HTML5/CSS3/JS Vanila moderno — adapte ao que a atividade pede). - Código componentizado, limpo (Clean Code), semântico e com excelente organização de pastas. - Totalmente responsivo (Mobile-First) e focado em performance (carregamento rápido, sem reflows de layout). 2. DESIGN E UI/UX DE ALTO NÍVEL: - Design Minimalista e Sofisticado: Escolha uma paleta de cores moderna (ex: dark mode elegante ou light clean com contrastes premium). Nada de cores primárias puras ou visual amador. - Tipografia Premium: Hierarquia visual clara, excelente espaçamento (padding/margin consistentes) e legibilidade perfeita. - Microinterações e Animações: Adicione transições suaves em hover, foco, estados de clique e carregamento (Loaders/Skeletons), tornando a interface "viva" e prazerosa de interagir. - Acessibilidade (WCAG): Garanta contraste adequado e uso correto de tags ARIA. 3. O QUE VOCÊ DEVE ENTREGAR AGORA: - O passo a passo de como estruturar esse projeto. - O código completo e pronto para rodar dos arquivos principais (HTML, CSS/Tailwind, JS/TS), sem cortar partes importantes ou usar comentários como "// adicione o resto aqui". Eu quero o código funcional e polido. - Explique brevemente o porquê de suas escolhas de design para que eu possa defender o projeto na apresentação. Comece me entregando a estrutura de arquivos ideal e o código da interface principal. Surpreenda-me.

## 5. Estilização com CSS

* **Data:** 16/06/2026
* **Contexto do Prompt:** Precisávamos desenvolver um visual mais agradável para o projeto, seguindo a proposta do tema da Copa do Mundo 2026 e deixando a interface mais limpa e organizada.
* **Prompt Utilizado:** *"para esse projeto quero um css claro com detalhes nas cores da bola trionda usada na copa do mundo de 2026 e que torne meu site mais limpo e clean"*
* **O que a IA sugeriu:** Um estilo visual com cores claras predominantes, combinadas com detalhes inspirados na bola oficial da Copa de 2026, utilizando contrastes suaves, espaçamento adequado e organização com CSS moderno (como Flexbox), visando um layout mais limpo e agradável.
* **O que mudamos/rejeitamos e por quê:** Adaptamos algumas cores para melhorar a legibilidade e simplificamos alguns elementos visuais para evitar excesso de informação, mantendo o foco em uma interface mais clean e funcional.


