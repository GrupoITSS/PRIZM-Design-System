---
"@grupoitss/prizm-ui": minor
---

Item: nova prop `separateActions`. Com `interactive` ou `href` e `actions`, o corpo (media, título, descrição e meta) vira o botão ou link principal e as `actions` ficam fora dele, sem controle dentro de controle. Hover e foco são os do Item interativo (o anel aparece na linha quando o corpo tem foco), e `onClick` e `aria-current` vão para o corpo. Sem a prop, nada muda.

Item: a linha principal (media, conteúdo, meta e actions) não quebra mais por padrão. O conteúdo tem `min-w-0`, o título em texto trunca com reticências, e `meta` e `actions` mantêm o tamanho. Título que não é texto (um elemento) não é embrulhado: passe um elemento que trunque. A nova prop `wrap` devolve o comportamento anterior. Quem dependia da quebra e tem linhas estreitas deve rever.
