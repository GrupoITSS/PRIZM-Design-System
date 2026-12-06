import {
  DndContext,
  DragOverlay,
  PointerSensor,
  pointerWithin,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragMoveEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import * as React from "react";
import { createPortal } from "react-dom";
import type { TreeDropPosition, TreeMove } from "./tree.types";
import { treeDragOverlayStyles, treeRootDropStyles } from "./tree.styles";

/** Id da zona que move para a raiz. */
export const ROOT_DROP_ID = "__prizm-tree-root__";

/** Abre a pasta depois de o item arrastado ficar este tempo sobre ela. */
const AUTO_EXPAND_MS = 600;

interface DropState {
  id: string | null;
  position: TreeDropPosition;
  valid: boolean;
}

interface TreeDndContextValue {
  enabled: boolean;
  dragId: string | null;
  drop: DropState | null;
  cutId: string | null;
}

const TreeDndContext = React.createContext<TreeDndContextValue>({
  enabled: false,
  dragId: null,
  drop: null,
  cutId: null,
});

export function useTreeDnd() {
  return React.use(TreeDndContext);
}

interface ItemData {
  isFolder: boolean;
  label: string;
  /** O `li` do item, lido na hora de soltar (não na renderização). */
  getElement: () => HTMLElement | null;
}

/** Item dentro do outro: mover uma pasta para dentro de si mesma ou de um descendente. */
function isInside(dragEl: HTMLElement | null, targetEl: HTMLElement | null) {
  return Boolean(dragEl && targetEl && dragEl.contains(targetEl));
}

/** Onde soltar: perto da borda de cima, antes; da de baixo, depois; no meio de uma pasta, dentro. */
export function positionFor(y: number, rect: { top: number; height: number }, isFolder: boolean): TreeDropPosition {
  const offset = (y - rect.top) / rect.height;
  if (isFolder) {
    if (offset < 0.25) return "before";
    if (offset > 0.75) return "after";
    return "inside";
  }
  return offset < 0.5 ? "before" : "after";
}

export interface TreeDndProviderProps {
  onMove?: (move: TreeMove) => void;
  canDrop?: (move: TreeMove) => boolean;
  rootLabel: string;
  setExpanded: (id: string, open: boolean) => void;
  isExpanded: (id: string) => boolean;
  cutId: string | null;
  children: React.ReactNode;
}

/** Arrastar e soltar da Tree (pedido 9 do CMS, parte C), com o @dnd-kit. */
export function TreeDndProvider({
  onMove,
  canDrop,
  rootLabel,
  setExpanded,
  isExpanded,
  cutId,
  children,
}: TreeDndProviderProps) {
  const [dragId, setDragId] = React.useState<string | null>(null);
  const [dragLabel, setDragLabel] = React.useState("");
  const [drop, setDrop] = React.useState<DropState | null>(null);
  const expandTimerRef = React.useRef<{ id: string; timer: number } | null>(null);
  const labelsRef = React.useRef(new Map<string, string>());

  // Arrastar começa depois de 5px: o clique na linha continua escolhendo e abrindo.
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const clearExpandTimer = () => {
    if (expandTimerRef.current) window.clearTimeout(expandTimerRef.current.timer);
    expandTimerRef.current = null;
  };

  const evaluate = (event: DragMoveEvent): DropState | null => {
    const { active, over, activatorEvent, delta } = event;
    if (!over) return null;
    if (over.id === ROOT_DROP_ID) {
      const move: TreeMove = { id: String(active.id), targetId: null, position: "inside" };
      return { id: null, position: "inside", valid: canDrop?.(move) ?? true };
    }
    const data = over.data.current as ItemData | undefined;
    const activeData = active.data.current as ItemData | undefined;
    const pointer = activatorEvent as PointerEvent;
    const y = (pointer.clientY ?? 0) + delta.y;
    const position = positionFor(y, over.rect, data?.isFolder ?? false);
    const id = String(over.id);
    const move: TreeMove = { id: String(active.id), targetId: id, position };
    const valid =
      id !== active.id &&
      !isInside(activeData?.getElement() ?? null, data?.getElement() ?? null) &&
      (canDrop?.(move) ?? true);
    return { id, position, valid };
  };

  const onDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current as ItemData | undefined;
    setDragId(String(event.active.id));
    setDragLabel(data?.label ?? "");
    labelsRef.current.set(String(event.active.id), data?.label ?? "");
  };

  const onDragMove = (event: DragMoveEvent) => {
    const next = evaluate(event);
    setDrop((prev) =>
      prev?.id === next?.id && prev?.position === next?.position && prev?.valid === next?.valid
        ? prev
        : next,
    );
    // Pasta fechada sob o ponteiro, no meio: abre depois de um tempo.
    if (next?.id && next.position === "inside" && next.valid && !isExpanded(next.id)) {
      if (expandTimerRef.current?.id !== next.id) {
        clearExpandTimer();
        const id = next.id;
        expandTimerRef.current = {
          id,
          timer: window.setTimeout(() => setExpanded(id, true), AUTO_EXPAND_MS),
        };
      }
    } else {
      clearExpandTimer();
    }
  };

  const reset = () => {
    clearExpandTimer();
    setDragId(null);
    setDrop(null);
  };

  const onDragEnd = (event: DragEndEvent) => {
    const final = evaluate(event);
    reset();
    if (final?.valid) {
      onMove?.({ id: String(event.active.id), targetId: final.id, position: final.position });
    }
  };

  const labelOf = (id: string | number) =>
    labelsRef.current.get(String(id)) ??
    document.querySelector<HTMLElement>(`[data-id="${CSS.escape(String(id))}"]`)?.dataset.label ??
    "";

  const where = (id: string | number) =>
    id === ROOT_DROP_ID ? rootLabel.toLowerCase() : labelOf(id);

  // Anúncios do leitor de tela em pt-BR (o padrão do @dnd-kit é em inglês).
  const announcements: Announcements = {
    onDragStart: ({ active }) => `Arrastando ${labelOf(active.id)}.`,
    onDragOver: ({ active, over }) =>
      over ? `${labelOf(active.id)} sobre ${where(over.id)}.` : `${labelOf(active.id)} fora da árvore.`,
    onDragEnd: ({ active, over }) =>
      over ? `${labelOf(active.id)} solto em ${where(over.id)}.` : `${labelOf(active.id)} não foi movido.`,
    onDragCancel: ({ active }) => `Movimento de ${labelOf(active.id)} cancelado.`,
  };

  const value = React.useMemo(
    () => ({ enabled: true, dragId, drop, cutId }),
    [dragId, drop, cutId],
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={onDragStart}
      onDragMove={onDragMove}
      // O "over" muda depois do move: recalcula também aqui, senão o destino fica um passo atrás.
      onDragOver={onDragMove}
      onDragEnd={onDragEnd}
      onDragCancel={reset}
      accessibility={{
        announcements,
        screenReaderInstructions: {
          draggable:
            "Para mover pelo teclado, use Ctrl+X no item e Ctrl+V no destino. Esc cancela.",
        },
      }}
    >
      <TreeDndContext value={value}>{children}</TreeDndContext>
      {typeof document !== "undefined"
        ? createPortal(
            <DragOverlay dropAnimation={null}>
              {dragId ? (
                <div data-slot="tree-drag-overlay" className={treeDragOverlayStyles}>
                  {dragLabel}
                </div>
              ) : null}
            </DragOverlay>,
            document.body,
          )
        : null}
    </DndContext>
  );
}

/** Zona que move para a raiz: aparece enquanto um item é arrastado. */
export function TreeRootDropZone({ label }: { label: string }) {
  const { dragId, drop } = useTreeDnd();
  const { setNodeRef, isOver } = useDroppable({ id: ROOT_DROP_ID, disabled: !dragId });
  if (!dragId) return null;
  const state = isOver && drop?.id === null ? (drop.valid ? "valid" : "invalid") : undefined;
  return (
    <li role="none" ref={setNodeRef} data-slot="tree-root-drop" data-drop={state} className={treeRootDropStyles}>
      {label}
    </li>
  );
}

/** Arrastar e soltar de uma linha. */
export function useTreeItemDnd({
  id,
  label,
  isFolder,
  draggable,
}: {
  id: string;
  label: string;
  isFolder: boolean;
  draggable: boolean;
}) {
  const { enabled, dragId, drop, cutId } = useTreeDnd();
  // A linha do item; o `li` (para evitar ciclos) é o treeitem em volta dela, lido só ao soltar.
  const rowNodeRef = React.useRef<HTMLElement | null>(null);
  const data: ItemData = {
    isFolder,
    label,
    getElement: () => rowNodeRef.current?.closest<HTMLElement>('[role="treeitem"]') ?? null,
  };
  const drag = useDraggable({ id, disabled: !enabled || !draggable, data });
  const dropTarget = useDroppable({ id, disabled: !enabled, data });
  const setDragNode = drag.setNodeRef;
  const setDropNode = dropTarget.setNodeRef;

  const bindRow = React.useCallback(
    (node: HTMLElement | null) => {
      rowNodeRef.current = node;
      setDragNode(node);
      setDropNode(node);
    },
    [setDragNode, setDropNode],
  );

  const dropHere = drop && drop.id === id ? drop : null;
  return {
    bindRow,
    listeners: enabled && draggable ? drag.listeners : undefined,
    isDragging: dragId === id,
    isCut: cutId === id,
    dropPosition: dropHere?.position,
    dropValid: dropHere?.valid,
  };
}
