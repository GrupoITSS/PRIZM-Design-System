import type * as React from "react";
import type {
  Layout,
  LayoutChangedMeta,
  LayoutStorage,
} from "react-resizable-panels";

export type ResizableDirection = "horizontal" | "vertical";

/**
 * Tamanho de um painel.
 *
 * - **Número:** porcentagem do grupo (`25` é 25%). É a regra do Prizm.
 * - **String com unidade:** passa direto para a biblioteca (`"240px"`, `"20rem"`, `"30%"`).
 */
export type ResizableSize = number | string;

/**
 * Configuração de um painel dentro do grupo de painéis redimensionáveis.
 *
 * A API é focada em **props**: o chamador passa um array de painéis com
 * `content` e configurações de tamanho. Para compor por `children`, use
 * `ResizablePanel` e `ResizableHandle`.
 */
export interface ResizablePanelConfig {
  /**
   * Identificador do painel. Sem ele, o índice do array é usado.
   * Para salvar o tamanho (`autoSaveId`), prefira ids fixos.
   */
  id?: string;
  /**
   * Conteúdo React exibido dentro do painel.
   */
  content: React.ReactNode;
  /**
   * Classe adicional aplicada ao painel.
   */
  className?: string;
  /**
   * Tamanho padrão. Número é porcentagem.
   */
  defaultSize?: ResizableSize;
  /**
   * Tamanho mínimo. Número é porcentagem.
   */
  minSize?: ResizableSize;
  /**
   * Tamanho máximo. Número é porcentagem.
   */
  maxSize?: ResizableSize;
  /**
   * Define se o painel é colapsável.
   */
  collapsible?: boolean;
  /**
   * Tamanho quando colapsado. Número é porcentagem.
   */
  collapsedSize?: ResizableSize;
}

export interface ResizablePanelsProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Lista de painéis a serem renderizados dentro do grupo.
   * Para compor por `children`, deixe `panels` de fora.
   */
  panels?: ResizablePanelConfig[];
  /**
   * Painéis e alças como filhos: `ResizablePanel` e `ResizableHandle`.
   * Ignorado quando `panels` é passado.
   */
  children?: React.ReactNode;
  /**
   * Direção do grupo de painéis.
   *
   * @default "horizontal"
   */
  direction?: ResizableDirection;
  /**
   * Se verdadeiro, exibe um "grip" visual dentro do handle entre os painéis.
   * Cada `ResizableHandle` pode sobrescrever.
   *
   * @default true
   */
  withHandle?: boolean;
  /**
   * Identificador opcional passado para o grupo subjacente.
   */
  id?: string;
  /**
   * Salva o tamanho dos painéis sob esta chave e o restaura na próxima visita.
   * Use uma chave por tela ou por contexto (por exemplo, `kb-resizable-<workspace>`).
   * Os painéis precisam de `id` fixo.
   */
  autoSaveId?: string;
  /**
   * Onde `autoSaveId` salva. Padrão: `localStorage` (sem salvar fora do navegador).
   * Aceita qualquer objeto com `getItem` e `setItem`, como `sessionStorage`.
   */
  storage?: LayoutStorage;
  /**
   * Tamanhos iniciais por id de painel, em porcentagem do grupo. Com `autoSaveId`,
   * o valor salvo tem prioridade.
   */
  defaultLayout?: Layout;
  /**
   * Tamanho mínimo da área que aceita o arraste da alça, em px, centrada na linha.
   * A linha tem 1px; a biblioteca amplia a área até esse mínimo: `fine` para mouse e
   * `coarse` para toque.
   *
   * @default { fine: 10, coarse: 24 } (a biblioteca usa 20 no toque; o Prizm sobe para 24, WCAG 2.5.8)
   *
   * Equivale ao `hitAreaMargins` da `react-resizable-panels` 2.x, com outra medida: lá é a
   * margem de cada lado (5px e 15px); aqui é o tamanho total da área.
   */
  resizeTargetMinimumSize?: { coarse: number; fine: number };
  /**
   * Chamado quando o redimensionamento termina (soltar o mouse, tecla, duplo clique).
   */
  onLayoutChanged?: (layout: Layout, meta: LayoutChangedMeta) => void;
}

export interface ResizablePanelProps extends Omit<
  ResizablePanelConfig,
  "content"
> {
  /**
   * Conteúdo do painel.
   */
  children?: React.ReactNode;
}

export interface ResizableHandleProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Mostra o grip. Sem valor, segue o `withHandle` do grupo.
   */
  withHandle?: boolean;
  /**
   * Desabilita o redimensionamento por esta alça.
   */
  disabled?: boolean;
  /**
   * Identificador da alça dentro do grupo.
   */
  id?: string;
}
