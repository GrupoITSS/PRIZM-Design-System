---
"@grupoitss/prizm-tokens": major
---

**O Docnix passa à escala roxa do guia da marca, com o `#4b009d` como primário, e ao raio padrão do Prizm.**

**Escala:** `color.docnix.purple.100` a `900` são os degraus do guia (o primário `#4b009d` é o 600) e o `950` é o 1000 do guia (`#0f001f`). O 50 (`#f6f2fa`) é derivado: 5% do primário sobre branco. A escala anterior era um roxo acinzentado, derivado e não medido; a nova é bem mais saturada e mais escura.

**Tokens do `docnix/base`:**

| Token | Claro | Escuro |
|---|---|---|
| `primary` (e o `ring`, que o segue) | purple 600 (era 950) | purple 500 (era 600) |
| `primary-weak` / `-strong` | purple 50 / 800 | purple 700 / 300 |
| `decoration-subtle` / `-soft` / `-muted` | purple 100 / 200 / 300 | purple 700 / 600 / 500 |
| `decoration` / `-strong` / `-bold` | purple 500 / 700 / 900 | purple 400 / 300 / 200 |
| `sidebar` | purple 700 (era 950) | purple 900 (era 950) |
| `sidebar-primary` (item ativo) | purple 800 (era 700) | purple 800 (era 700) |
| `sidebar-border` | purple 600 (era 900) | purple 800 (era 900) |
| `sidebar-foreground`, `sidebar-primary-foreground`, `sidebar-accent-foreground` | purple-neutral 50 (eram `white`, `green.200` e `white`) | purple-neutral 50 |
| `sidebar-muted-foreground` | purple-neutral 300 (era 400) | purple-neutral 400 |
| `sidebar-ring` | purple 400 (era o `purple.800` do Tailwind) | purple 400 |

No escuro, os degraus de `primary-weak` e `decoration-*` descem dois passos na escala porque o 950 e o 900 do guia são quase pretos (1,02:1 e 1,06:1 contra a página) e os fundos suaves deixariam de aparecer.

**Raio:** o `docnix/base` deixa de sobrescrever o raio e passa a usar as foundations (xs 2, sm 6, md 8, lg 10, xl 14, 2xl 16, 3xl 24, 4xl 32). Antes era mais quadrado (1, 2, 4, 6, 8, 10, 14, 20). Os botões do Docnix passam de 4px para 8px, como no site e no app.

**Contraste:** texto branco sobre o primário a 11,76:1 no claro e a 7,54:1 no escuro (purple 500). O anel de foco, que segue o primário, fica a 2,63:1 contra a página escura, abaixo dos 3:1: exceção do time, decidida em 04/12/2026 (a alternativa avaliada foi o purple 400, a 4,66:1). Texto da sidebar a 13,42:1 (claro) e 17,79:1 (escuro).

**Quem é afetado:** quem usa o Docnix. Tudo o que é roxo, a sidebar e os raios mudam de aparência.
