---
"@grupoitss/prizm-ui": minor
---

**AppHeader: o header de todas as soluções vira componente (DS-102).**

- Novo `AppHeader` em `@grupoitss/prizm-ui/app-header`, com três zonas: logo e seletor de solução, busca opcional (`search`) e conta (`aiAction`, encaixe `actions`, `onHelp` e o usuário). Altura em `header-height` (48px no PAS, Docnix e Tchello; 44px no AFIPE; 56px no Digitrol). O padding esquerdo de 8px põe o centro do logo a 24px da borda, na coluna dos ícones da sidebar recolhida.
- Novo `AppLauncher`: o seletor de solução abre um diálogo "Soluções" com busca e a grade de soluções (Item com `href`; "Saiba mais" separado, em nova aba; selo "Quero conhecer!" nas não contratadas; `aria-current` na atual). Abaixo de md, abre num Sheet.
- Seletor de empresa no menu do usuário (`companies`, `currentCompanyId`, `onCompanyChange`), com busca acima de 7 empresas. Conteúdo extra do menu em `accountMenu`.
- Acessibilidade: `<header>` como banner, link "Pular para o conteúdo" como primeiro foco, logo com nome "Início · <organização>", ajuda em Button ghost icon-sm com nome. Abaixo de md, a ação de IA fica só com o ícone (mantém o nome), nome e empresa saem e fica o avatar, e a busca some.
