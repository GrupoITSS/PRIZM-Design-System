---
"@grupoitss/prizm-tokens": minor
"@grupoitss/prizm-ui": patch
---

**Tokens de texto de corpo e unidade de espaçamento (pedido 18 do CMS).**

- Seis estilos de texto compostos, iguais em todas as marcas e plataformas: `body-md` (16/24/400), `body-sm` (14/20/400), `body-xs` (12/16/400), `label-sm` (14/20/500), `label-xs` (12/16/500) e `code-sm` (mono 12/16/400). Em `css/platforms/*.css` como `--prizm-body-sm-font-size` e seus pares (entrelinha, peso, espaçamento entre letras, família), e como `--prizm-style-body-sm-*`.
- No preset do Tailwind, utilitários `text-body-md`, `text-body-sm`, `text-body-xs`, `text-label-sm`, `text-label-xs` e `text-code-sm`, que aplicam tamanho, entrelinha, peso e espaçamento. A família não vai junto: use `text-code-sm font-mono`.
- Token `spacing-unit` (`--prizm-spacing-unit`, 4px) em `css/foundations.css`. O `@grupoitss/prizm-ui/styles.css` aponta o `--spacing` do Tailwind para ele, então `p-4`, `gap-2` e `h-8` passam a sair como `calc(var(--prizm-spacing-unit) * n)`, com os mesmos valores de antes.
- Documentação no README do pacote: quando usar `page-padding`, `section-gap`, `section-padding-y` e `container-padding-x`, e a lista de passos recomendados da escala.

Os tokens foram criados à mão no `tokens.json`, como os de movimento. Para não sumirem no próximo sync, é preciso criá-los também no Tokens Studio e no Figma (estilos de texto `body/*`, `label/*`, `code/sm` e a variável `spacing-unit`).
