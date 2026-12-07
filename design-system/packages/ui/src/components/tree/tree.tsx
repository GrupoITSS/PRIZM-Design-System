import { cn } from "../../lib/cn";
import * as React from "react";
import { Button } from "../button";
import { ChevronRight, FileText, Folder, FolderOpen } from "../icons";
import { Input } from "../input";
import { Spinner } from "../spinner";
import { Tooltip } from "../tooltip";
import { createPortal } from "react-dom";
import { TreeDndProvider, TreeRootDropZone, useTreeItemDnd } from "./tree-dnd";
import {
  treeGroupClipStyles,
  treeGroupStyles,
  treeGroupWrapperStyles,
  treeItemActionStyles,
  treeItemActionsStyles,
  treeItemChevronStyles,
  treeItemDescriptionStyles,
  treeItemEditSuffixStyles,
  treeItemDropStyles,
  treeItemHighlightStyles,
  treeItemLabelStyles,
  treeItemRowStyles,
  treeItemRowWithDescriptionStyles,
  treeItemStyles,
  treeItemTextStyles,
  treeErrorStyles,
  treeStatusStyles,
  treeStyles,
} from "./tree.styles";
import type { TreeItemActionProps, TreeItemProps, TreeMove, TreeProps } from "./tree.types";
import { splitHighlight } from "./tree.utils";

interface TreeContextValue {
  selected: string | null;
  select: (id: string) => void;
  isExpanded: (id: string) => boolean;
  setExpanded: (id: string, open: boolean) => void;
  activeId: string | null;
  setActiveId: (id: string) => void;
  highlight?: string;
}

const TreeContext = React.createContext<TreeContextValue | null>(null);
const LevelContext = React.createContext(1);

function useTree() {
  const ctx = React.use(TreeContext);
  if (!ctx) throw new Error("TreeItem: use dentro de um Tree.");
  return ctx;
}

const ITEM_SELECTOR = '[role="treeitem"]';

/** Itens visíveis na ordem da tela: pastas fechadas não renderizam os filhos. */
function visibleItems(root: HTMLElement | null) {
  // Um grupo que está fechando fica no DOM até a transição acabar, com `inert`: não entra na navegação.
  return root
    ? Array.from(root.querySelectorAll<HTMLElement>(ITEM_SELECTOR)).filter(
        (el) => !el.closest("[inert]"),
      )
    : [];
}

/** Prazo para tirar o grupo do DOM se o `transitionend` não vier (animação desligada). */
const GROUP_EXIT_FALLBACK_MS = 350;

/**
 * Presença do grupo de filhos, para animar a altura (pedido 15 do CMS). `present` é "está no DOM";
 * `shown` é "está aberto" (decide a altura, 0 ou 1 `fr`). Ao abrir, o grupo monta fechado e abre
 * dois quadros depois, para a transição ter de onde partir. Ao fechar, fica no DOM, fechando,
 * e sai quando a transição termina. Se já nasce aberto (`defaultExpanded`), não anima.
 */
function useGroupPresence(wantOpen: boolean) {
  const [present, setPresent] = React.useState(wantOpen);
  const [shown, setShown] = React.useState(wantOpen);
  if (wantOpen && !present) setPresent(true);
  if (!wantOpen && shown) setShown(false);

  React.useEffect(() => {
    if (!wantOpen || !present || shown) return;
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setShown(true));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [wantOpen, present, shown]);

  React.useEffect(() => {
    if (wantOpen || !present) return;
    const timer = window.setTimeout(() => setPresent(false), GROUP_EXIT_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [wantOpen, present]);

  const onTransitionEnd = (event: React.TransitionEvent<HTMLElement>) => {
    if (wantOpen || event.target !== event.currentTarget) return;
    if (event.propertyName === "grid-template-rows") setPresent(false);
  };

  return { present, shown, onTransitionEnd };
}

/**
 * Árvore de pastas e itens (DS-96). Padrão tree do WAI-ARIA: uma parada de Tab, setas,
 * Home e End, busca pela primeira letra, Enter ou Espaço para escolher.
 *
 * @example
 * <Tree aria-label="Pastas e artigos" defaultExpanded={["manual"]} onSelect={abrir}>
 *   <TreeItem id="manual" label="Manual de uso">
 *     <TreeItem id="acesso" label="Acesso" />
 *   </TreeItem>
 * </Tree>
 */
function Tree({
  className,
  selected: selectedProp,
  defaultSelected = null,
  onSelect,
  expanded: expandedProp,
  defaultExpanded = [],
  onExpandedChange,
  onExpand,
  highlight,
  scrollToSelected = false,
  onMove,
  canDrop,
  rootDropLabel = "Mover para a raiz",
  children,
  ...props
}: TreeProps) {
  // Mover pelo teclado (pedido 9 do CMS): Ctrl+X marca, Ctrl+V solta no destino, Esc cancela.
  const [cutId, setCutId] = React.useState<string | null>(null);
  const [announcement, setAnnouncement] = React.useState("");
  const rootRef = React.useRef<HTMLUListElement>(null);
  const [selectedState, setSelectedState] = React.useState<string | null>(defaultSelected);
  const [expandedState, setExpandedState] = React.useState<string[]>(defaultExpanded);
  const selected = selectedProp !== undefined ? selectedProp : selectedState;
  const expanded = expandedProp ?? expandedState;
  const [activeId, setActiveId] = React.useState<string | null>(selected);

  const select = React.useCallback(
    (id: string) => {
      if (selectedProp === undefined) setSelectedState(id);
      onSelect?.(id);
    },
    [selectedProp, onSelect],
  );

  const setExpanded = React.useCallback(
    (id: string, open: boolean) => {
      const next = open ? Array.from(new Set([...expanded, id])) : expanded.filter((x) => x !== id);
      if (expandedProp === undefined) setExpandedState(next);
      onExpandedChange?.(next);
      // Carga sob demanda (pedido 9 do CMS): avisa a pasta que acabou de abrir.
      if (open && !expanded.includes(id)) onExpand?.(id);
    },
    [expanded, expandedProp, onExpandedChange, onExpand],
  );

  const isExpanded = React.useCallback((id: string) => expanded.includes(id), [expanded]);

  // Roving tabindex: um item com tabIndex 0. Se o ativo sumiu (pasta fechada), volta ao primeiro.
  React.useLayoutEffect(() => {
    const items = visibleItems(rootRef.current);
    if (!items.length) return;
    if (!activeId || !items.some((el) => el.dataset.id === activeId)) {
      const sel = items.find((el) => el.dataset.id === selected);
      setActiveId((sel ?? items[0]).dataset.id ?? null);
    }
  }, [activeId, selected, expanded]);

  // Rola até o escolhido quando ele muda ou quando a pasta dele abre (pedido 9 do CMS). "nearest"
  // só rola o necessário: se o item já aparece, nada se mexe.
  React.useEffect(() => {
    if (!scrollToSelected || !selected) return;
    const row = rootRef.current?.querySelector<HTMLElement>(
      `[data-id="${CSS.escape(selected)}"] > [data-slot="tree-item-row"]`,
    );
    row?.scrollIntoView?.({ block: "nearest" });
  }, [scrollToSelected, selected, expanded]);

  const typeaheadRef = React.useRef({ text: "", at: 0 });

  const onKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    const target = event.target as HTMLElement;
    if (target.getAttribute("role") !== "treeitem") return; // campo de nome, botões
    const items = visibleItems(rootRef.current);
    const index = items.indexOf(target);
    const id = target.dataset.id!;
    const isFolder = target.hasAttribute("aria-expanded");
    const open = target.getAttribute("aria-expanded") === "true";
    const focus = (el?: HTMLElement | null) => {
      if (!el) return;
      event.preventDefault();
      setActiveId(el.dataset.id!);
      el.focus();
    };

    const mod = event.ctrlKey || event.metaKey;
    if (onMove && mod && event.key.toLowerCase() === "x") {
      if (target.dataset.draggable !== "true") return;
      event.preventDefault();
      setCutId(id);
      setAnnouncement(
        `${target.dataset.label} recortado. Vá até o destino e aperte Ctrl+V. Esc cancela.`,
      );
      return;
    }
    if (onMove && mod && event.key.toLowerCase() === "v" && cutId) {
      event.preventDefault();
      const cutEl = rootRef.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(cutId)}"]`);
      const move: TreeMove = { id: cutId, targetId: id, position: isFolder ? "inside" : "after" };
      const valid =
        cutId !== id && !(cutEl && cutEl.contains(target)) && (canDrop?.(move) ?? true);
      if (!valid) {
        setAnnouncement(`Não é possível mover ${cutEl?.dataset.label ?? ""} para ${target.dataset.label}.`);
        return;
      }
      setCutId(null);
      onMove(move);
      setAnnouncement(
        `${cutEl?.dataset.label ?? ""} movido ${isFolder ? "para dentro de" : "para depois de"} ${target.dataset.label}.`,
      );
      return;
    }
    if (event.key === "Escape" && cutId) {
      event.preventDefault();
      setCutId(null);
      setAnnouncement("Movimento cancelado.");
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        return focus(items[index + 1]);
      case "ArrowUp":
        return focus(items[index - 1]);
      case "Home":
        return focus(items[0]);
      case "End":
        return focus(items[items.length - 1]);
      case "ArrowRight":
        event.preventDefault();
        if (isFolder && !open) return setExpanded(id, true);
        if (isFolder && open) return focus(target.querySelector<HTMLElement>(`[role="group"] > ${ITEM_SELECTOR}`));
        return;
      case "ArrowLeft":
        event.preventDefault();
        if (isFolder && open) return setExpanded(id, false);
        return focus(target.parentElement?.closest<HTMLElement>(ITEM_SELECTOR));
      case "Enter":
      case " ":
        event.preventDefault();
        return select(id);
      case "F10":
        if (!event.shiftKey) return;
      // falls through
      case "ContextMenu": {
        const menu = target.querySelector<HTMLElement>(':scope > [data-slot="tree-item-row"] [data-tree-menu]');
        if (!menu) return;
        event.preventDefault();
        menu.dataset.keyboardOpen = "true";
        menu.focus();
        menu.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        return;
      }
      default: {
        if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
        const now = Date.now();
        const t = typeaheadRef.current;
        t.text = now - t.at > 500 ? event.key.toLowerCase() : t.text + event.key.toLowerCase();
        t.at = now;
        const order = [...items.slice(index + 1), ...items.slice(0, index + 1)];
        const match = order.find((el) => (el.dataset.label ?? "").toLowerCase().startsWith(t.text));
        return focus(match);
      }
    }
  };

  const ctx = React.useMemo(
    () => ({ selected, select, isExpanded, setExpanded, activeId, setActiveId, highlight }),
    [selected, select, isExpanded, setExpanded, activeId, highlight],
  );

  React.useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    if (!props["aria-label"] && !props["aria-labelledby"]) {
      console.warn('Tree: sem nome acessível. Passe aria-label (ex.: "Pastas e artigos") ou aria-labelledby.');
    }
  }, [props]);

  const tree = (
    <TreeContext value={ctx}>
      <ul
        ref={rootRef}
        role="tree"
        data-slot="tree"
        className={cn(treeStyles, className)}
        onKeyDown={onKeyDown}
        {...props}
      >
        {children}
        {onMove ? <TreeRootDropZone label={rootDropLabel} /> : null}
      </ul>
    </TreeContext>
  );

  return (
    <>
      {onMove ? (
        <TreeDndProvider
          onMove={onMove}
          canDrop={canDrop}
          rootLabel={rootDropLabel}
          setExpanded={setExpanded}
          isExpanded={isExpanded}
          cutId={cutId}
        >
          {tree}
        </TreeDndProvider>
      ) : (
        tree
      )}
      {onMove && typeof document !== "undefined"
        ? createPortal(
            <div role="status" aria-live="polite" className="sr-only" data-slot="tree-announcer">
              {announcement}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

function TreeItem({
  id,
  label,
  description,
  tooltip,
  icon,
  badge,
  actions,
  children,
  folder,
  draggable = true,
  loading = false,
  loadingLabel = "Carregando…",
  error,
  onRetry,
  retryLabel = "Tentar de novo",
  editing,
  onRename,
  onCancelEdit,
  editPlaceholder = "Sem título",
  editSuffix,
  className,
  ...props
}: TreeItemProps) {
  const tree = useTree();
  const level = React.use(LevelContext);
  const hasChildren = Array.isArray(children) ? children.some(Boolean) : Boolean(children);
  const isFolder = folder || hasChildren;
  const open = isFolder && tree.isExpanded(id);
  const group = useGroupPresence(open && (hasChildren || loading || error != null));
  const isSelected = tree.selected === id;
  const [focused, setFocused] = React.useState(false);
  // Num item que existe, o campo começa com o nome (renomear); numa linha nova, vazio.
  const [name, setName] = React.useState(label);
  const [wasEditing, setWasEditing] = React.useState(editing);
  if (editing !== wasEditing) {
    setWasEditing(editing);
    if (editing) setName(label);
  }
  // O nome do treeitem vem só do rótulo, sem os filhos (senão a pasta lê a lista inteira).
  const labelId = React.useId();
  const descriptionId = React.useId();
  const editSuffixId = React.useId();
  const hasEditSuffix = editing && editSuffix != null;
  const hasDescription = description != null && !editing;
  const { bindRow, listeners, isDragging, isCut, dropPosition, dropValid } = useTreeItemDnd({
    id,
    label,
    isFolder,
    draggable: draggable && !editing,
  });

  const defaultIcon = isFolder ? open ? <FolderOpen /> : <Folder /> : <FileText />;

  const onRowClick = () => {
    tree.setActiveId(id);
    if (isFolder) tree.setExpanded(id, !open);
    tree.select(id);
  };

  const row = (
    <div
      ref={bindRow}
      data-slot="tree-item-row"
      data-selected={isSelected}
      data-focused={focused}
      data-drop={dropPosition}
      data-drop-valid={dropPosition ? dropValid : undefined}
      data-dragging={isDragging || undefined}
      data-cut={isCut || undefined}
      className={cn(
        treeItemRowStyles,
        treeItemDropStyles,
        hasDescription && treeItemRowWithDescriptionStyles,
      )}
      onClick={editing ? undefined : onRowClick}
      {...listeners}
    >
      <span aria-hidden="true" data-open={open} className={treeItemChevronStyles}>
        {isFolder ? <ChevronRight /> : null}
      </span>
      <span aria-hidden="true" className="inline-flex">
        {icon ?? defaultIcon}
      </span>
      {editing ? (
        <>
          <Input
            size="sm"
            autoFocus
            aria-label="Nome"
            aria-describedby={hasEditSuffix ? editSuffixId : undefined}
            placeholder={editPlaceholder}
            value={name}
            className="h-7 flex-1"
            onChange={(e) => setName(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === "Enter" && name.trim()) onRename?.(name.trim());
              if (e.key === "Escape") onCancelEdit?.();
            }}
            onFocus={(e) => e.currentTarget.select()}
          onBlur={() =>
            name.trim() && name.trim() !== label ? onRename?.(name.trim()) : onCancelEdit?.()
          }
          />
          {hasEditSuffix ? (
            <span id={editSuffixId} data-slot="tree-item-edit-suffix" className={treeItemEditSuffixStyles}>
              {editSuffix}
            </span>
          ) : null}
        </>
      ) : (
        <span className={treeItemTextStyles}>
          <span id={labelId} data-slot="tree-item-label" className={treeItemLabelStyles}>
            {tree.highlight
              ? splitHighlight(label, tree.highlight).map((part, i) =>
                  part.match ? (
                    // eslint-disable-next-line @eslint-react/no-array-index-key -- trechos posicionais do rótulo
                    <mark key={i} data-slot="tree-item-highlight" className={treeItemHighlightStyles}>
                      {part.text}
                    </mark>
                  ) : (
                    // eslint-disable-next-line @eslint-react/no-array-index-key -- trechos posicionais do rótulo
                    <React.Fragment key={i}>{part.text}</React.Fragment>
                  ),
                )
              : label}
          </span>
          {hasDescription ? (
            <span
              id={descriptionId}
              data-slot="tree-item-description"
              className={treeItemDescriptionStyles}
            >
              {description}
            </span>
          ) : null}
        </span>
      )}
      {badge && !editing ? <span className="inline-flex shrink-0">{badge}</span> : null}
      {actions && !editing ? (
        <span
          data-slot="tree-item-actions"
          className={treeItemActionsStyles}
          onClick={(e) => e.stopPropagation()}
        >
          {actions}
        </span>
      ) : null}
    </div>
  );

  return (
    <li
      role="treeitem"
      data-slot="tree-item"
      data-id={id}
      data-draggable={draggable && !editing ? "true" : undefined}
      data-label={label}
      aria-level={level}
      aria-selected={isSelected}
      aria-expanded={isFolder ? open : undefined}
      aria-label={editing ? editPlaceholder : undefined}
      aria-labelledby={editing ? undefined : labelId}
      aria-describedby={hasDescription ? descriptionId : undefined}
      aria-busy={isFolder && loading ? true : undefined}
      tabIndex={tree.activeId === id ? 0 : -1}
      className={cn(treeItemStyles, className)}
      onFocus={(e) => {
        if (e.target === e.currentTarget) {
          setFocused(true);
          tree.setActiveId(id);
        }
      }}
      onBlur={(e) => {
        if (e.target === e.currentTarget) setFocused(false);
      }}
      {...props}
    >
      {tooltip != null && !editing ? <Tooltip content={tooltip}>{row}</Tooltip> : row}
      {group.present ? (
        <LevelContext value={level + 1}>
          <div
            data-slot="tree-group-wrapper"
            data-state={group.shown ? "open" : "closed"}
            inert={!group.shown}
            onTransitionEnd={group.onTransitionEnd}
            className={treeGroupWrapperStyles}
          >
            <div data-slot="tree-group-clip" className={treeGroupClipStyles}>
              <ul role="group" data-slot="tree-group" className={treeGroupStyles}>
                {loading ? (
                  // Fora da navegação da árvore (não é treeitem): o aviso é lido pelo role="status".
                  <li role="none" data-slot="tree-item-loading" className={treeStatusStyles}>
                    <Spinner size="sm" aria-hidden="true" />
                    <span role="status">{loadingLabel}</span>
                  </li>
                ) : error != null ? (
                  <li role="none" data-slot="tree-item-error" className={treeStatusStyles}>
                    <span role="alert" className={treeErrorStyles}>
                      {error}
                    </span>
                    {onRetry ? (
                      <Button variant="link" size="xs" className="h-auto px-0" onClick={onRetry}>
                        {retryLabel}
                      </Button>
                    ) : null}
                  </li>
                ) : (
                  children
                )}
              </ul>
            </div>
          </div>
        </LevelContext>
      ) : null}
    </li>
  );
}

/**
 * Botão de ação da linha: Button ghost icon-xs, fora do Tab (padrão tree). Com `menu`, é o
 * "⋮" que Shift+F10 abre. Ao voltar o foco para ele (menu fechado), o foco volta à linha.
 */
function TreeItemAction({ menu, className, onFocus, ...props }: TreeItemActionProps) {
  return (
    <Button
      variant="ghost"
      size="icon-xs"
      tabIndex={-1}
      data-slot="tree-item-action"
      data-tree-menu={menu ? "" : undefined}
      className={cn(treeItemActionStyles, className)}
      onFocus={(e) => {
        onFocus?.(e);
        const el = e.currentTarget as HTMLElement;
        if (el.dataset.keyboardOpen === "true") {
          delete el.dataset.keyboardOpen;
          return;
        }
        // Fora do Tab: foco que chega ao botão (clique ou menu fechando) volta para a linha,
        // que é a parada do Tab da árvore.
        el.closest<HTMLElement>('[role="treeitem"]')?.focus();
      }}
      {...props}
    />
  );
}

export { Tree, TreeItem, TreeItemAction };
