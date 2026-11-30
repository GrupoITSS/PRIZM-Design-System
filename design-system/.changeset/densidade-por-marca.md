---
"@grupoitss/prizm-tokens": minor
---

Densidade das composições por marca (DS-86): tokens `page-padding` e `section-gap`.

- `--prizm-page-padding`: respiro da área de conteúdo (PageContainer). 32px em PAS, PAS · CMS e Tchello; 16px em Docnix, AFIPE e Digitrol.
- `--prizm-section-gap`: espaço entre PageHeader, PageSections e colunas. 24px em PAS, PAS · CMS e Tchello; 16px em Docnix, AFIPE e Digitrol.
- No Tailwind, entram na escala de espaçamento: `p-page-padding`, `gap-section-gap`.
- No celular (abaixo de 640px), a página usa 16px em todas as marcas: a regra fica com quem monta a tela (`p-4 sm:p-page-padding`).
