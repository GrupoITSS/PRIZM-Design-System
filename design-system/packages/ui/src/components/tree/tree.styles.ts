/**
 * PRIZM Tree — árvore de pastas e itens no padrão tree do WAI-ARIA.
 *
 * Decisões de 01/12/2026 (DS-96): componente próprio, fora da Sidebar (D2); linha de 32px em
 * todos os níveis (D5); hover e escolhido em `accent`, o escolhido com peso medium (D6); dentro
 * da Sidebar, as cores `sidebar-*`. Foco do Prizm (anel `ring` com offset `ring-offset`, como o
 * Button), com a linha em foco acima das outras para o anel não ficar coberto (acessibilidade,
 * decisão 2). Ações visíveis em hover, foco e no escolhido (T2).
 *
 * @see https://www.w3.org/WAI/ARIA/apg/patterns/treeview/
 */
export const treeStyles = "flex flex-col gap-1 text-body-sm";

/** O `li` com `role="treeitem"` recebe o foco; o anel fica na linha. */
export const treeItemStyles = "group/tree-item flex flex-col gap-1 outline-none";

export const treeItemRowStyles = [
  "group/tree-row relative flex h-8 min-w-0 cursor-pointer items-center gap-2 rounded-md px-2",
  "text-foreground in-data-[sidebar=sidebar]:text-sidebar-foreground",
  "hover:bg-accent hover:text-accent-foreground",
  "in-data-[sidebar=sidebar]:hover:bg-sidebar-accent in-data-[sidebar=sidebar]:hover:text-sidebar-accent-foreground",
  "data-[selected=true]:bg-accent data-[selected=true]:font-medium data-[selected=true]:text-accent-foreground",
  "in-data-[sidebar=sidebar]:data-[selected=true]:bg-sidebar-accent in-data-[sidebar=sidebar]:data-[selected=true]:text-sidebar-accent-foreground",
  "[:focus-visible>&]:z-10 [:focus-visible>&]:ring-[3px] [:focus-visible>&]:ring-ring [:focus-visible>&]:ring-offset-2 [:focus-visible>&]:ring-offset-ring-offset",
  "[&_svg]:size-4 [&_svg]:shrink-0",
].join(" ");

/** Seta da pasta: gira 90° com a pasta aberta. No item, o mesmo espaço fica vazio. */
export const treeItemChevronStyles =
  "inline-flex size-4 shrink-0 items-center justify-center transition-transform duration-base motion-reduce:transition-none data-[open=true]:rotate-90";

export const treeItemLabelStyles = "min-w-0 flex-1 truncate";

/**
 * Linha com `description`: o nome e a segunda linha empilhados, e a linha cresce (mínimo de 32px).
 * Pedido 9 do CMS, 06/12/2026.
 */
export const treeItemRowWithDescriptionStyles = "h-auto min-h-8 py-1";

export const treeItemTextStyles = "flex min-w-0 flex-1 flex-col";

/**
 * Segunda linha: `text-body-xs` em `muted-foreground`, cortada com reticências.
 *
 * Contraste (07/12/2026, tokens de origin/main): sobre o `accent` da linha em hover ou escolhida, o
 * `muted-foreground` fica em 4,06–4,13:1 no escuro de todas as marcas (texto de 12px pede 4,5).
 * Nesses estados a descrição usa a cor do texto da linha (`accent-foreground`, 9,86:1 ou mais).
 * Dentro da Sidebar, usa `sidebar-muted-foreground`: o `muted-foreground` da página fica em 1,78:1
 * na sidebar do Docnix claro; o da sidebar fica em 5,53:1 ou mais.
 */
export const treeItemDescriptionStyles = [
  "truncate text-body-xs text-muted-foreground in-data-[sidebar=sidebar]:text-sidebar-muted-foreground",
  "group-hover/tree-row:text-current! group-data-[selected=true]/tree-row:text-current!",
].join(" ");

/** Trecho que casa com a busca (`highlight`): o par weak/strong do primary, como uma tag (D1). */
export const treeItemHighlightStyles = "rounded-xs bg-primary-weak text-primary-strong";

export const treeItemActionsStyles = [
  "ml-auto flex shrink-0 items-center opacity-0",
  "group-hover/tree-row:opacity-100 group-data-[selected=true]/tree-row:opacity-100 group-data-[focused=true]/tree-row:opacity-100",
  "has-[[data-state=open]]:opacity-100",
].join(" ");

/**
 * Texto fixo depois do campo em edição (`editSuffix`). Herda a cor da linha: em hover ou escolhida,
 * `muted-foreground` não passa de 4,5:1 sobre o `accent` no escuro.
 */
export const treeItemEditSuffixStyles = "shrink-0 text-body-sm";

/** Linha de estado da pasta (carregando ou erro), no lugar dos filhos. Pedido 9 do CMS. */
export const treeStatusStyles =
  "flex min-h-8 items-center gap-2 px-2 text-body-sm text-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0";

/** Mensagem de erro da carga: `destructive-strong`, como o texto de erro dos campos. */
export const treeErrorStyles = "text-destructive-strong";

/** Subnível: recuo de 14px com a guia à esquerda, como o Figma (`Tree / Group`). */
export const treeGroupStyles =
  "ml-3.5 flex flex-col gap-1 border-l border-border pl-2 pt-1 in-data-[sidebar=sidebar]:border-sidebar-border";

/**
 * Envoltório do grupo de filhos: anima a altura de 0 a 1 `fr` ao abrir e ao fechar (pedido 15 do
 * CMS). Duração `base` do DS; abre com `ease-out` e fecha com `ease-in`. Sem animação com
 * `prefers-reduced-motion`.
 */
export const treeGroupWrapperStyles = [
  "grid grid-rows-[0fr]",
  "transition-[grid-template-rows] duration-base ease-in",
  "data-[state=open]:grid-rows-[1fr] data-[state=open]:ease-out",
  "motion-reduce:transition-none",
].join(" ");

/**
 * Recorte dentro do envoltório. Sem padding de propósito: o `pt-1` da lista não deixa a faixa
 * fechar abaixo de 4px, e o grupo "fechado" ainda ocuparia esse vão.
 */
export const treeGroupClipStyles = "min-h-0 overflow-hidden";

/**
 * Botão de ação da linha (`TreeItemAction`). O hover do Button ghost é `accent`, a mesma cor da
 * linha em hover e da escolhida: o botão sumia. Sobre a linha, o hover é o `accent` com um véu de
 * 10% do `foreground`, como o véu do Toggle ligado (TG5), mas pelo `foreground` para aparecer
 * também no escuro (1,34:1 contra o `accent`, e não 1,1:1 com preto). Decisão de 06/12/2026.
 */
export const treeItemActionStyles = [
  "hover:bg-[color-mix(in_srgb,var(--prizm-color-accent),var(--prizm-color-foreground)_10%)] hover:text-accent-foreground",
  "in-data-[sidebar=sidebar]:hover:bg-[color-mix(in_srgb,var(--prizm-color-sidebar-accent),var(--prizm-color-sidebar-foreground)_10%)] in-data-[sidebar=sidebar]:hover:text-sidebar-accent-foreground",
].join(" ");

/**
 * Destino ao arrastar (pedido 9 do CMS): linha de 2px em `primary` antes ou depois, e anel
 * `primary` para dentro de uma pasta. Destino inválido em `destructive`. O item arrastado e o
 * recortado (Ctrl+X) ficam a 50%.
 */
export const treeItemDropStyles = [
  "data-[drop=before]:before:absolute data-[drop=before]:before:inset-x-0 data-[drop=before]:before:-top-0.5 data-[drop=before]:before:h-0.5 data-[drop=before]:before:rounded-full data-[drop=before]:before:bg-primary",
  "data-[drop=after]:after:absolute data-[drop=after]:after:inset-x-0 data-[drop=after]:after:-bottom-0.5 data-[drop=after]:after:h-0.5 data-[drop=after]:after:rounded-full data-[drop=after]:after:bg-primary",
  "data-[drop=inside]:ring-2 data-[drop=inside]:ring-primary",
  // Inválido: o seletor repete a posição para ganhar das regras de cima.
  "data-[drop-valid=false]:cursor-not-allowed",
  "data-[drop-valid=false]:data-[drop=before]:before:bg-destructive data-[drop-valid=false]:data-[drop=after]:after:bg-destructive data-[drop-valid=false]:data-[drop=inside]:ring-destructive",
  "data-[dragging=true]:opacity-50 data-[cut=true]:opacity-50",
].join(" ");

/** O que segue o ponteiro ao arrastar: o nome do item num cartão. */
export const treeDragOverlayStyles =
  "inline-flex h-8 items-center rounded-md border border-border bg-popover px-2 text-body-sm text-popover-foreground shadow-md";

/** Zona que move para a raiz, no fim da árvore, enquanto se arrasta. */
export const treeRootDropStyles = [
  "flex h-8 items-center justify-center rounded-md border border-dashed border-border px-2 text-body-xs text-muted-foreground",
  "data-[drop=valid]:border-primary data-[drop=valid]:text-foreground data-[drop=invalid]:border-destructive",
].join(" ");
