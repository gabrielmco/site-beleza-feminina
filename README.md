# Velora Landing

![Hero Screenshot](hero-screenshot.png)


Landing page editorial para a marca ficticia Velora, feita em React 16, Vite, Sass, GSAP e Lenis.

O projeto usa assets WebP em `src/assets/velora/` para reduzir tempo de carregamento, reveal de texto com GSAP/ScrollTrigger e carrossel infinito controlado por JavaScript para evitar salto visual no fim do loop.

## Rodar localmente

```bash
npm install
npm run start -- --host 127.0.0.1 --port 3011
```

Abra:

```text
http://127.0.0.1:3011/
```

## Build

```bash
npm run build
```

Os avisos atuais do Sass sobre `@import` e API legada nao bloqueiam a build.

## Estrutura principal

- `src/components/banner.js`: hero
- `src/components/cases.js`: colecao
- `src/components/veloraSections.js`: ritual, texturas, manifesto, galeria, carrossel, CTA e footer
- `src/pages/home.js`: intro, Lenis, reveals GSAP e carrossel infinito
- `src/assets/velora/`: fotografias editoriais otimizadas em WebP
