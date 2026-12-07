---
"@grupoitss/prizm-ui": minor
---

**Dialog: `size="full"` removido e `fullscreen` com `height="fill"` na altura da tela (pedido 13 do CMS, ponto a verificar).**

- **Removido:** `size="full"`, que tirava só o limite de largura e deixava a folga de 16px de cada lado. Saem também `full` de `dialogSizes` e do tipo `DialogSize`, e a entrada do `dialog.tokens.json`. O CMS já não usava; o Figma tinha uma variante só no celular, que não tem equivalente no código.
  - Quem usava `size="full"` e quer a tela inteira passa `size="fullscreen"`.
  - Quem quer a largura da tela menos 32px, como antes, passa `className="max-w-none"`.
- **Corrigido:** `size="fullscreen"` com `height="fill"` ficava 32px mais baixo que a tela. O `fill` (`h-[calc(100dvh-2rem)]` ) vinha depois do `h-dvh` do `fullscreen` e vencia no `cn`. Agora a combinação resolve para `h-dvh`. No `fullscreen`, o `fill` não muda nada e pode ser omitido; a documentação da prop diz isso.
- Testes: `fullscreen` com `fill` mantém `h-dvh`, e `dialogSizes` não traz mais o `full`.
