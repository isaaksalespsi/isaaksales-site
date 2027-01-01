# isaaksales.com.br

Site de Isaak Sales, psicólogo (CRP 17/7150). HTML estático publicado pela Cloudflare Pages.

- `index.html`, `palestras/`, `curriculo/`: as três páginas.
- `assets/js/motion.js`: efeitos de rolagem (sol, curva, marca-texto). Desligados quando o visitante pede "reduzir movimento".
- `assets/vendor/`: GSAP, ScrollTrigger e Lenis.

Cloudflare Pages: sem comando de build; diretório de saída é a raiz (`/`).

## Formulário de contato

`assets/js/triagem.js` envia o contato, com aceite, para `functions/api/contato.js` (Cloudflare Pages Function), que repassa para uma planilha do Google por Apps Script. Variáveis no Cloudflare Pages: `PLANILHA_URL` e `PLANILHA_TOKEN`. Sem elas, o formulário avisa que não registrou e segue para o WhatsApp.
