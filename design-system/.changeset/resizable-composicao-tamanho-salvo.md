---
"@grupoitss/prizm-ui": minor
---

Resizable: pedido 8 do CMS (GIES-1723). `ResizablePanels` ganha `autoSaveId` (salva o tamanho dos painéis em `localStorage` e o restaura na próxima visita) e `storage` (troca onde salva: `sessionStorage` ou qualquer objeto com `getItem` e `setItem`). Os painéis precisam de `id` fixo; sem `id`, o índice vira o id.

Resizable: novos `ResizablePanel` e `ResizableHandle` para compor por `children`, útil para conteúdo grande e com estado. `panels` continua funcionando, e as duas formas não se misturam (com `panels`, os `children` são ignorados). A alça tem nome acessível padrão ("Redimensionar painéis"); passe `aria-label` quando houver mais de uma. Novas props `defaultLayout` e `onLayoutChanged`.

Resizable: **correção de tamanho.** Na `react-resizable-panels` 4, número solto em `defaultSize`, `minSize`, `maxSize` e `collapsedSize` é pixel, e o componente repassava os números como estavam: `defaultSize={30}` virava 30px, embora a documentação dissesse porcentagem. Agora número é porcentagem (30 é 30%), como documentado. String com unidade passa direto (`"240px"`). Quem passava números esperando pixel deve trocar por `"240px"`.
