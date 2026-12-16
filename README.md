# Botanika Case Study — Experiência Digital Completa

Este projeto apresenta o estudo de caso completo de **Product Design, UX/UI e Desenvolvimento Android** do aplicativo **Botanika**, o app foi concebido e desenvolvido por **Nicole Oliveira Gonçalves** e **Stela Montenegro**; este estudo de caso foi escrito por **Nicole**.

---

## 🌿 Sobre o Projeto

O site documenta toda a trajetória do produto, desde a motivação humana inicial até a implementação do aplicativo funcional nativo para Android com Jetpack Compose, Material 3 e integrações com APIs especializadas.

### Destaques do Estudo de Caso:
- **Narrativa em 12 capítulos**, na ordem descoberta → definição → design → implementação → resultados:
  01 Resumo · 02 Origem · 03 Problema · 04 Pesquisa (personas e benchmarking) · 05 Definição (objetivos, pilares, requisitos) · 06 Arquitetura da informação · 07 Fluxos · 08 Design system · 09 Protótipo Figma · 10 App real · 11 Engenharia · 12 Resultados e roadmap.
- **Protótipo antes das telas reais:** o Figma (cap. 9) vem antes do app implementado (cap. 10).
- **Interações:** abas e steppers de fluxo, sitemap por aba, citação revelada palavra a palavra, contadores animados, paleta clicável, protótipo Figma carregado sob demanda, tour das telas com lightbox, slider de nível do jardim, trilho lateral de capítulos e barra de progresso.
- **Acessibilidade:** skip-link, abas ARIA com teclado, drawer acessível e suporte a `prefers-reduced-motion`.
- **Arquitetura técnica & stack Android:** Kotlin, Jetpack Compose, Room, Firebase Auth/Firestore, CameraX, PlantNet, Perenual e DeepL.

---

## 📁 Estrutura de Arquivos

```
Botanika-CaseStudy/
├── index.html                # Página principal com todas as seções e meta tags
├── ARCHITECTURE.md           # Guia detalhado da arquitetura e padrões técnicos
├── css/
│   ├── base.css              # Design tokens, tipografia, resets e utilitários
│   ├── layout.css            # Header, drawer, trilho de capítulos, progresso e footer
│   ├── components.css        # Abas, steppers, cards, mockups, lightbox, slider
│   ├── sections.css          # Hub central de importação das seções
│   ├── decor.css             # Ilustrações botânicas vetoriais em segundo plano
│   └── sections/             # Módulos de CSS leves divididos por capítulo
├── js/
│   ├── main.js               # Entrypoint modular ES6 (orquestrador principal)
│   └── modules/              # Módulos desacoplados com responsabilidade única (SRP)
│       ├── toast.js          # Notificações e feedback
│       ├── navigation.js     # Scroll spy, progresso, header e drawer
│       ├── animations.js     # Revelações, rotator e contadores
│       ├── tabs.js           # Abas acessíveis WAI-ARIA
│       ├── stepper.js        # Passo a passo de fluxos
│       ├── swatches.js       # Cópia de cores da paleta
│       ├── figmaLoader.js    # Carregamento sob demanda do Figma
│       ├── tourLightbox.js   # Tour de telas e modal Lightbox
│       └── gardenLevel.js    # Simulador do nível do jardim
└── assets/
    ├── Apps/  Diagrams/  Logos/  Personas/  Photos/  Plants/  Tech/  Telas/
```

---

## 🚀 Como Executar Localmente

Você pode abrir o arquivo `index.html` diretamente em qualquer navegador moderno ou rodar um servidor estático local:

```bash
# Com Python 3
python3 -m http.server 3000

# Ou com Node.js / npx serve
npx serve .
```

Acesse em seu navegador: `http://localhost:3000`

---

## 🔗 Links Oficiais

- **Landing Page Oficial:** [https://botanika-landing.vercel.app/](https://botanika-landing.vercel.app/)
- **Protótipo Interativo no Figma:** [Acessar no Figma](https://www.figma.com/proto/TRjfebqelT8vH3s0vg2pf5/BotaniKa?node-id=110-242&p=f&t=mo3gNKvEw3TaJxy9-1&scaling=scale-down&content-scaling=fixed&page-id=110%3A235&starting-point-node-id=110%3A239&show-proto-sidebar=1)

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---

**Autoria:** estudo de caso por Nicole Oliveira Gonçalves · app por Nicole e Stela Montenegro
*Cultive seu próprio ritmo ✿&#xFE0E;*
