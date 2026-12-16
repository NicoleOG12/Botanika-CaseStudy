<div align="center">

  <img src="assets/Logos/logo-verde.png" alt="Logo botâniKa" width="120" />

  # botâniKa — Estudo de Caso
  ### Product Design, UX/UI & Desenvolvimento Android Nativo

  <p align="center">
    <i>“Mais do que identificar plantas, queremos aproximar as pessoas da natureza e tornar o cuidado parte da rotina.”</i>
  </p>

  <p align="center">
    <a href="https://botanika-landing.vercel.app/" target="_blank">
      <img src="https://img.shields.io/badge/Landing_Page-1E4A31?style=for-the-badge&logo=vercel&logoColor=EA8AB2" alt="Landing Page" />
    </a>
    <a href="https://www.figma.com/proto/TRjfebqelT8vH3s0vg2pf5/BotaniKa?node-id=110-242" target="_blank">
      <img src="https://img.shields.io/badge/Figma_Prototype-EA8AB2?style=for-the-badge&logo=figma&logoColor=1E4A31" alt="Protótipo Figma" />
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-E4EDE6?style=for-the-badge&logo=opensourceinitiative&logoColor=1E4A31" alt="Licença MIT" />
    </a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Kotlin-7F52FF?style=flat-square&logo=kotlin&logoColor=white" />
    <img src="https://img.shields.io/badge/Jetpack_Compose-4285F4?style=flat-square&logo=jetpackcompose&logoColor=white" />
    <img src="https://img.shields.io/badge/Material_3-757575?style=flat-square&logo=materialdesign&logoColor=white" />
    <img src="https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black" />
    <img src="https://img.shields.io/badge/CameraX-02569B?style=flat-square&logo=android&logoColor=white" />
    <img src="https://img.shields.io/badge/Room_DB-3DDC84?style=flat-square&logo=sqlite&logoColor=black" />
  </p>

</div>

---

## 🌿 Sobre o Estudo de Caso

O **botâniKa** é um ecossistema digital criado para conectar pessoas, plantas e pets. Este projeto documenta a jornada completa de concepção do produto — desde a pesquisa com usuários e benchmarking de mercado até a criação do Design System no Figma e a implementação de um aplicativo nativo para Android.

> ✍️ **Autoria:**  
> - **Estudo de Caso & Product Design:** [Nicole Oliveira Gonçalves](https://github.com/NicoleOG12)  
> - **Desenvolvimento do App Android:** [Nicole Oliveira Gonçalves](https://github.com/NicoleOG12) e [Stela Montenegro](https://github.com/stela-sm)

---

## 📖 Estrutura Editorial em 12 Capítulos

A narrativa é organizada em uma sequência lógica editorial de descoberta, definição, design e engenharia:

| Cap. | Título | Foco Principal |
|:---:|:---|:---|
| **01** | **Resumo do Projeto** | Visão executiva, métricas de entrega e tldr |
| **02** | **Origem da Ideia** | Motivação humana, frustrações reais e propósito do app |
| **03** | **O Problema** | Dores dos usuários: regas esquecidas, toxicidade para pets e nomes científicos |
| **04** | **Pesquisa de Usuários** | Personas aprofundadas e análise competitiva de mercado |
| **05** | **Definição do Produto** | Objetivos estratégicos, pilares da marca e matriz de requisitos |
| **06** | **Arquitetura da Informação** | Jornadas de usuário, sitemap e hierarquia de navegação |
| **07** | **Fluxos Principais** | Identificação por câmera, rotina de rega e adição de espécies |
| **08** | **Design System** | Paleta de cores, tipografia editorial, ícones manuais e componentes |
| **09** | **Protótipo Interativo** | Protótipo navegável em alta fidelidade no Figma |
| **10** | **O App Real** | Telas reais implementadas em Jetpack Compose e gamificação do jardim |
| **11** | **Engenharia & Stack** | Arquitetura técnica Android, Clean Architecture e consumo de APIs |
| **12** | **Retrospectiva & Roadmap** | Aprendizados técnicos e próximos passos do produto |

---

## ✨ Destaques de UX & Funcionalidades

- 📸 **Identificação de Espécies:** Integração com CameraX e API do PlantNet para reconhecimento visual de folhas e flores.
- 🐾 **Atenção Pet-Friendly:** Filtro e alertas destacados sobre plantas seguras ou tóxicas para cães e gatos.
- 💧 **Rotina Inteligente de Cuidados:** Agendamento de rega, adubação e borrifação com alarmes exatos no Android.
- 🎨 **Identidade Visual com Alma:** Ícones desenhados à mão (doodles), paleta verde sálvia e rosa blush, e tipografia acolhedora.
- 🌱 **Gamificação do Jardim:** Evolução do perfil do usuário de *Semente* até *Mestra do Jardim*.

---

## 🛠️ Stack Tecnológica

### 📱 Aplicativo Android
- **Linguagem & UI:** Kotlin + Jetpack Compose + Material Design 3
- **Arquitetura:** MVVM + Clean Architecture + Coroutines & Flow
- **Armazenamento:** Room Database (Offline-first) + Firebase Firestore
- **Autenticação:** Firebase Auth
- **Câmera:** CameraX API
- **APIs Externas:** PlantNet API (Visão Computacional), Perenual API (Guia de Cultivo) e DeepL API (Tradução)

### 🌐 Web & Estudo de Caso
- **Arquitetura:** Clean Vanilla Architecture com **ES Modules (ES6)**
- **Estilos:** CSS Modular em Camadas (ITCSS Pattern) + Tokens de Design
- **Acessibilidade (a11y):** WAI-ARIA Tabs, navegação por teclado, Focus Trap no Drawer e suporte a `prefers-reduced-motion`
- **Performance:** Lazy loading de iframes pesados (Figma on-demand), assets vetoriais otimizados

---

## 📁 Estrutura do Repositório

```bash
Botanika-CaseStudy/
├── index.html                   # Página principal com narrativa em 12 capítulos
├── ARCHITECTURE.md              # Documentação detalhada dos padrões de arquitetura
├── LICENSE                      # Licença de código aberto MIT
├── README.md                    # Apresentação do projeto
├── css/                         # Arquitetura de Estilos Modular (ITCSS)
│   ├── base.css                 # Tokens de cor, tipografia oficial e resets
│   ├── layout.css               # Header fixo, drawer modal e trilho de leitura
│   ├── components.css           # Abas WAI-ARIA, steppers, lightbox e cards
│   ├── decor.css                # Ilustrações botânicas vetoriais em background
│   ├── sections.css             # Hub central de importação das seções
│   └── sections/                # Módulos de CSS divididos por capítulo
│       ├── 00-hero.css          # Hero banner e estrutura base
│       ├── 01-discovery.css     # Resumo, Origem, Problema e Pesquisa
│       ├── 02-architecture.css  # Definição e Arquitetura da Informação
│       ├── 03-design-system.css # Design System, Cores e Tipografia
│       ├── 04-app-tour.css      # Protótipo Figma e Tour do App Real
│       └── 05-engineering.css   # Engenharia, Resultados e Responsivo
├── js/                          # Arquitetura Modular ES6
│   ├── main.js                  # Orquestrador de inicialização de módulos
│   └── modules/                 # Módulos de responsabilidade única (SRP)
│       ├── animations.js        # Revelações ao rolar e contadores animados
│       ├── figmaLoader.js       # Carregamento sob demanda do Figma
│       ├── gardenLevel.js       # Simulador do nível do jardim
│       ├── navigation.js        # Scroll spy, progresso e drawer acessível
│       ├── stepper.js           # Passo a passo de fluxos
│       ├── swatches.js          # Cópia de cores da paleta para o clipboard
│       ├── tabs.js              # Abas acessíveis WAI-ARIA
│       ├── toast.js             # Notificações flutuantes
│       └── tourLightbox.js      # Tour de telas e modal Lightbox
└── assets/                      # Mídias e recursos otimizados
    ├── Apps/                    # Benchmarking de concorrentes
    ├── Diagrams/                # Diagramas de arquitetura e fluxos
    ├── Logos/                   # Logotipos oficiais em alta resolução
    ├── Personas/                # Personas da pesquisa
    ├── Photos/                  # Fotografias editoriais
    ├── Plants/                  # Imagens de espécies
    ├── Tech/                    # Ícones de tecnologias
    └── Telas/                   # Screenshots reais de alta fidelidade do app
```

---

## 🚀 Como Executar Localmente

Como o projeto utiliza **ES Modules nativos**, basta executar um servidor estático local:

```bash
# Opção 1: Com Python 3
python3 -m http.server 3000

# Opção 2: Com Node.js / npx serve
npx serve .
```

Acesse em seu navegador: [`http://localhost:3000`](http://localhost:3000)

---

## 🔗 Links Oficiais

- 🌸 **Landing Page Oficial:** [botanika-landing.vercel.app](https://botanika-landing.vercel.app/)
- 🎨 **Protótipo Interativo no Figma:** [Acessar no Figma](https://www.figma.com/proto/TRjfebqelT8vH3s0vg2pf5/BotaniKa?node-id=110-242&p=f&t=mo3gNKvEw3TaJxy9-1&scaling=scale-down&content-scaling=fixed&page-id=110%3A235&starting-point-node-id=110%3A239&show-proto-sidebar=1)

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---

<div align="center">
  <sub>Feito com carinho para plantas, pessoas e pets ✿&#xFE0E;</sub><br>
  <sub>© 2026 botâniKa · Cultive seu próprio ritmo</sub>
</div>
