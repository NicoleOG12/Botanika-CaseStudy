# 🏛️ Arquitetura do Projeto — botâniKa Case Study

Este documento descreve os princípios arquiteturais, a estrutura de diretórios, a modularização de código e os padrões adotados no projeto do estudo de caso do **botâniKa**.

---

## 📐 1. Visão Geral da Arquitetura

O projeto foi estruturado seguindo os princípios de **Clean Architecture Frontend**, **Progressive Enhancement** e **Single Responsibility Principle (SRP)**, garantindo que o conteúdo seja acessível, performático e de fácil manutenção sem a necessidade de ferramentas pesadas de build.

```
Botanika-CaseStudy/
├── index.html                   # Documento semântico estruturado em 12 capítulos editoriais
├── ARCHITECTURE.md              # Documentação da arquitetura e padrões técnicos
├── README.md                    # Apresentação do projeto e instruções de execução
├── css/                         # Arquitetura de Estilos em Camadas (ITCSS Pattern)
│   ├── base.css                 # Design tokens, tipografia oficial, resets e variáveis globais
│   ├── layout.css               # Header fixo, drawer modal, trilho de capítulos e grid
│   ├── components.css           # Componentes reutilizáveis (abas, steppers, lightbox, cards)
│   ├── sections.css             # Hub central de importação das seções editoriais
│   ├── decor.css                # Elementos visuais decorativos (background branches & flowers)
│   └── sections/                # Módulos específicos e leves por capítulo
│       ├── 00-hero.css          # Hero banner, chip flutuante e estrutura base
│       ├── 01-discovery.css     # Cap. 01–04: Resumo, Origem, Problema e Pesquisa
│       ├── 02-architecture.css  # Cap. 05–07: Definição, Requisitos e Arquitetura
│       ├── 03-design-system.css # Cap. 08: Logos, Cores, Tipografia, Ícones e UI
│       ├── 04-app-tour.css      # Cap. 09–10: Figma, Tour de Telas e Gamificação
│       └── 05-engineering.css   # Cap. 11–12: Engenharia, Resultados e Responsivo
├── js/                          # Arquitetura Modular ES6
│   ├── main.js                  # Entrypoint principal que orquestra a inicialização dos módulos
│   └── modules/                 # Módulos com responsabilidade única (SRP)
│       ├── toast.js             # Notificações flutuantes e feedback ao usuário
│       ├── navigation.js        # Scroll spy, progresso de leitura, header e drawer acessível
│       ├── animations.js        # IntersectionObserver, contadores, rotator e quote reveal
│       ├── tabs.js              # Sistema de abas acessíveis WAI-ARIA com suporte a teclado
│       ├── stepper.js           # Passo a passo interativo dos fluxos do aplicativo
│       ├── swatches.js          # Cópia de tokens de cores para a área de transferência
│       ├── figmaLoader.js       # Carregamento sob demanda (lazy) do protótipo no Figma
│       ├── tourLightbox.js      # Tour de telas reais sincronizado com modal Lightbox
│       └── gardenLevel.js       # Simulador reativo de gamificação do app Android
└── assets/                      # Recursos visuais categorizados por contexto
    ├── Apps/                    # Mockups e comparativos de concorrentes
    ├── Diagrams/                # Diagramas de arquitetura técnica e fluxos
    ├── Logos/                   # Logotipos oficiais em alta resolução
    ├── Personas/                # Fotos e ilustrações das personas de pesquisa
    ├── Photos/                  # Fotografias editoriais de suporte à narrativa
    ├── Plants/                  # Imagens otimizadas de espécies de plantas
    ├── Tech/                    # Ícones de tecnologias (Kotlin, Compose, Room, APIs)
    └── Telas/                   # Screenshots reais de alta fidelidade do aplicativo
```

---

## 🎨 2. Arquitetura de Estilos (CSS Layers)

Os estilos seguem a separação por camadas de especificidade e responsabilidade:

1. **`base.css` (Tokens & Base):**  
   Define as variáveis CSS correspondentes ao `Theme/Color.kt` e `Theme/Type.kt` do app Android, reset CSS, tipografia editorial (`Playfair Display`, `DM Sans`, `Give You Glory`) e escalas de espaçamento.

2. **`layout.css` (Estrutura Global):**  
   Controla containers responsivos, barra de progresso de leitura fixa no topo, header com efeito de vidro fosco (`backdrop-filter`), trilho lateral de navegação rápida e drawer de capítulos para telas menores.

3. **`components.css` (UI Components):**  
   Contém os blocos de interface independentes: botões, abas WAI-ARIA, steppers numerados, cards de personas, mockup de smartphone, slider de gamificação e modal lightbox.

4. **`sections.css` (Camada Editorial):**  
   Aplica os layouts e grids específicos de cada um dos 12 capítulos do estudo de caso, respeitando o ritmo visual da leitura.

5. **`decor.css` (Camada Decorativa):**  
   Injeta ilustrações vetoriais botânicas e manchas de cor suaves como pseudo-elementos (`::before` e `::after`) via data URIs, sem poluir o DOM ou exigir requisições extras.

---

## ⚡ 3. Arquitetura de JavaScript (ES Modules)

O JavaScript foi totalmente modernizado e desacoplado em **módulos ES6**:

- **Nenhum escopo global poluído:** Todas as variáveis e funções estão encapsuladas em seus respectivos arquivos.
- **Single Responsibility:** Cada módulo em `js/modules/` executa uma única funcionalidade.
- **Graceful Degradation:** Se o JavaScript for desativado, todo o conteúdo permanece 100% legível e navegável.
- **Acessibilidade & Motion:** Todos os módulos respeitam a diretiva `prefers-reduced-motion: reduce`, desativando animações pesadas e entregando respostas instantâneas para quem necessita.

---

## ♿ 4. Acessibilidade (a11y) & Performance

- **Navegação por Teclado:** Abas e Lightbox com navegação completa por setas direcionais, tecla `Home`, `End` e `Escape`.
- **Focus Trapping:** O drawer de capítulos retém o foco enquanto aberto e restaura o foco para o elemento original ao fechar.
- **ARIA Semantics:** Uso rigoroso de `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-expanded` e `aria-controls`.
- **Lazy Loading & On-Demand:** Iframe pesado do Figma só é injetado no DOM quando o usuário clica para carregar, economizando banda e tempo de renderização.

---

## 🚀 5. Como Estender o Projeto

Para adicionar um novo módulo ou funcionalidade:
1. Crie o arquivo em `js/modules/novoModulo.js` exportando sua função de inicialização `initNovoModulo()`.
2. Importe e inicialize a função no `js/main.js`.
3. Adicione os estilos correspondentes na camada apropriada em `css/`.
