---
"@grupoitss/prizm-ui": minor
---

**AppHeader: portal público, estados do launcher, textos traduzíveis e botão da IA com estado (pedido 16).**

- `user` agora é opcional. Sem ele, o header não mostra avatar nem menu da conta (nem `companies` e `accountMenu`, que moram nesse menu). Novo encaixe `trailingSlot`, no fim da zona da conta, para o botão "Entrar" do portal. O separador só aparece quando há o que separar.
- `solutionsLoading`, `solutionsError` e `onRetrySolutions`: o painel do seletor de solução mostra "Carregando soluções…" (`role="status"`) ou o erro (`role="alert"`) com "Tentar novamente". As soluções que já existem continuam na lista, e "Nenhuma solução encontrada." não aparece nesses dois estados. `AppLauncher` ganhou `loading`, `error`, `onRetry` e `labels`.
- `labels` (parcial): troca qualquer texto do header e do painel. Os padrões seguem em português. Os textos com nome usam `{name}` e `{company}`. `helpLabel` e `skipLinkLabel` continuam valendo e têm precedência sobre `labels.help` e `labels.skipLink`.
- `aiAction.open`: quando definido, o botão da IA ganha `aria-expanded` e o fundo de aberto. Sem `open`, nada muda.
- Novas exportações: `appHeaderDefaultLabels`, `resolveAppHeaderLabels`, `fillAppHeaderLabel`, `appLauncherStatusStyles`, `appLauncherErrorStyles`, `appHeaderAiOpenStyles` e o tipo `AppHeaderLabels`.

Sem quebra: quem já passa `user` e não usa as novas props tem o mesmo header de antes.
