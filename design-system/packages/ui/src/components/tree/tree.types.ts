import type * as React from "react";
import type { ButtonProps } from "../button";

/** Onde soltar: antes ou depois do item de destino, ou dentro dele (pasta). */
export type TreeDropPosition = "before" | "after" | "inside";

/** Um movimento: o item `id` vai para `position` do `targetId` (`null` é a raiz). */
export interface TreeMove {
  id: string;
  targetId: string | null;
  position: TreeDropPosition;
}

export interface TreeProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  /** Nome da árvore para leitor de tela (ex.: "Pastas e artigos"). Use este ou `aria-labelledby`. */
  "aria-label"?: string;
  /** Id do item escolhido (controlado). */
  selected?: string | null;
  /** Id do item escolhido na primeira renderização (não controlado). */
  defaultSelected?: string | null;
  /** Chamado com o id quando a pessoa escolhe um item (clique, Enter ou Espaço). */
  onSelect?: (id: string) => void;
  /** Ids das pastas abertas (controlado). */
  expanded?: string[];
  /** Ids das pastas abertas na primeira renderização (não controlado). */
  defaultExpanded?: string[];
  /** Chamado com a lista nova de pastas abertas. */
  onExpandedChange?: (expanded: string[]) => void;
  /**
   * Chamado com o id da pasta que acabou de abrir (clique, Enter na seta ou seta para a direita).
   * Lugar para carregar os filhos sob demanda: marque o item com `loading` até chegarem.
   */
  onExpand?: (id: string) => void;
  /**
   * Texto da busca: o trecho do rótulo que casa fica realçado em cada item, sem diferenciar
   * maiúscula nem acento. A árvore não filtra: quem busca decide quais itens mostrar.
   */
  highlight?: string;
  /**
   * Rola até o item escolhido quando ele muda ou quando a pasta dele abre (por exemplo, ao abrir
   * um artigo por link). Só rola o necessário para o item aparecer.
   * @default false
   */
  scrollToSelected?: boolean;
  /**
   * Liga arrastar e soltar (pedido 9 do CMS). Chamado quando a pessoa solta um item num destino
   * válido: `{ id, targetId, position }`, com `position` em `before`, `after` ou `inside`, e
   * `targetId: null` para a raiz. A árvore não muda sozinha: quem usa move o dado.
   *
   * Pelo teclado: Ctrl+X (Cmd+X) no item, Ctrl+V (Cmd+V) no destino (dentro, se for pasta; depois,
   * se for item); Esc cancela.
   */
  onMove?: (move: TreeMove) => void;
  /**
   * Regra de destino, além das da árvore (não soltar no próprio item, nem dentro de um
   * descendente, e `inside` só em pasta). Ex.: artigo não recebe filhos de outro tipo.
   */
  canDrop?: (move: TreeMove) => boolean;
  /** Texto da zona que move para a raiz, que aparece enquanto se arrasta. Padrão: "Mover para a raiz". */
  rootDropLabel?: string;
}

export interface TreeItemProps
  extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "onSelect" | "children"> {
  /** Id único na árvore. É o valor de `selected`, `expanded` e `onSelect`. */
  id: string;
  /** Nome do item. Também é usado na busca pela primeira letra. */
  label: string;
  /**
   * Ícone antes do nome. Padrão: `Folder`/`FolderOpen` na pasta e `FileText` no item.
   * Decorativo: fica com `aria-hidden`.
   */
  icon?: React.ReactNode;
  /**
   * Segunda linha, abaixo do nome (ex.: o código do artigo). A linha cresce para caber. É lida
   * como descrição do item (`aria-describedby`).
   */
  description?: React.ReactNode;
  /**
   * Dica ao passar o mouse na linha, com o Tooltip do Prizm (ex.: o nome inteiro e o código).
   * Só complementa: o que importa precisa estar no nome ou na `description`, que o teclado e o
   * leitor de tela alcançam.
   */
  tooltip?: React.ReactNode;
  /** Selo no fim da linha (ex.: `<Badge size="sm">Rascunho</Badge>`). */
  badge?: React.ReactNode;
  /**
   * Ações da linha, com `TreeItemAction`. Aparecem em hover, foco e no item escolhido.
   * Ficam fora do Tab (padrão tree); Shift+F10 abre a ação marcada com `menu`.
   */
  actions?: React.ReactNode;
  /** Filhos (outros `TreeItem`). Com filhos, o item é uma pasta que abre e fecha. */
  children?: React.ReactNode;
  /** Força o item a se comportar como pasta, mesmo sem filhos (ex.: pasta vazia). */
  folder?: boolean;
  /**
   * Com `onMove` no Tree, o item pode ser arrastado (padrão). `false` tira o arrastar e o
   * Ctrl+X dele, por exemplo para quem não tem permissão de mover. Ele continua recebendo itens.
   * @default true
   */
  draggable?: boolean;
  /**
   * Filhos carregando (carga sob demanda): com a pasta aberta, mostra "Carregando…" no lugar dos
   * filhos, e o item fica com `aria-busy`. Use com `folder`.
   */
  loading?: boolean;
  /** Texto da carga. Padrão: "Carregando…". */
  loadingLabel?: string;
  /**
   * Erro ao carregar os filhos: com a pasta aberta, mostra a mensagem no lugar dos filhos e, com
   * `onRetry`, o botão de tentar de novo.
   */
  error?: React.ReactNode;
  /** Chamado pelo botão de tentar de novo, junto com `error`. */
  onRetry?: () => void;
  /** Texto do botão de tentar de novo. Padrão: "Tentar de novo". */
  retryLabel?: string;
  /**
   * Linha em edição: mostra o campo do nome no lugar do rótulo. Enter salva, Esc cancela. Numa linha
   * nova (`label=""`), o campo começa vazio; num item que existe, começa com o nome e selecionado,
   * para renomear.
   */
  editing?: boolean;
  /** Chamado com o nome digitado quando a pessoa aperta Enter na linha em edição. */
  onRename?: (name: string) => void;
  /** Chamado quando a pessoa aperta Esc ou sai da linha em edição sem salvar. */
  onCancelEdit?: () => void;
  /** Placeholder do campo de nome. Padrão: "Sem título". */
  editPlaceholder?: string;
  /**
   * Texto fixo mostrado logo depois do campo enquanto `editing` está ligado, como a extensão de um
   * arquivo (`".pdf"`): a pessoa vê que ela não muda e não precisa digitá-la. Não faz parte do
   * valor do campo (o `onRename` recebe só o que foi digitado), é lido junto com o campo
   * (`aria-describedby`) e não recebe o foco. Com ele, passe em `label` só o nome, sem a extensão.
   */
  editSuffix?: React.ReactNode;
}

export interface TreeItemActionProps extends Omit<ButtonProps, "variant" | "size"> {
  /** Nome do botão (ex.: "Mais opções de Contratos"). Obrigatório: o botão só tem ícone. */
  "aria-label": string;
  /** Marca o botão que abre o menu da linha ("⋮"). Shift+F10 e a tecla de menu acionam este. */
  menu?: boolean;
}
