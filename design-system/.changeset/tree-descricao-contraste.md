---
"@grupoitss/prizm-ui": patch
---

**Tree: contraste da segunda linha (`description`).**

- Na linha em hover ou escolhida, a descrição passa a usar a cor do texto da linha (`accent-foreground`). Em `muted-foreground` sobre o `accent`, ela ficava em 4,06–4,13:1 no escuro de todas as marcas; texto de 12px pede 4,5:1. Agora fica em 9,86:1 ou mais.
- Dentro da Sidebar, a descrição usa `sidebar-muted-foreground`. Com o `muted-foreground` da página, ficava em 1,78:1 na sidebar do Docnix claro e em 1,80:1 na do Digitrol claro. Agora fica em 5,53:1 ou mais.
