import { cn } from "../../lib/cn";
import { GripVertical } from "../icons";
import {
  Group as ResizablePanelGroup,
  Panel as RrpPanel,
  Separator as RrpSeparator,
  useDefaultLayout,
} from "react-resizable-panels";
import * as React from "react";

import {
  resizableGroupClasses,
  resizableHandleClasses,
} from "./resizable.styles";
import type {
  ResizableDirection,
  ResizableHandleProps,
  ResizablePanelProps,
  ResizablePanelsProps,
} from "./resizable.types";
import { getLocalStorage, noopStorage, toSize } from "./resizable.utils";

/**
 * Área mínima de arraste da alça, em px. Mouse: o padrão da biblioteca (10). Toque: 24, para
 * cumprir o alvo mínimo da WCAG 2.5.8 (a biblioteca usa 20).
 */
const DEFAULT_RESIZE_TARGET_MINIMUM_SIZE = { coarse: 24, fine: 10 };

const ResizableContext = React.createContext<{
  direction: ResizableDirection;
  withHandle: boolean;
}>({ direction: "horizontal", withHandle: true });

/**
 * Painel do grupo. Use dentro de `ResizablePanels`, por `children`.
 *
 * Tamanhos em número são porcentagem (`defaultSize={25}` é 25%). String com unidade
 * (`"240px"`) passa direto. Dê um `id` fixo para o tamanho ser salvo com `autoSaveId`.
 */
function ResizablePanel({
  id,
  className,
  defaultSize,
  minSize,
  maxSize,
  collapsible,
  collapsedSize,
  children,
}: ResizablePanelProps) {
  return (
    <RrpPanel
      id={id}
      data-slot="resizable-panel"
      defaultSize={toSize(defaultSize)}
      minSize={toSize(minSize)}
      maxSize={toSize(maxSize)}
      collapsible={collapsible}
      collapsedSize={toSize(collapsedSize)}
      className={className}
    >
      {children}
    </RrpPanel>
  );
}

ResizablePanel.displayName = "ResizablePanel";

/**
 * Alça entre dois painéis. Já é focável e redimensiona pelo teclado (setas, Home e End).
 * Mostra o grip conforme `withHandle` (padrão: o do grupo). O nome acessível padrão é
 * "Redimensionar painéis"; com mais de uma alça, passe um `aria-label` de cada uma.
 */
function ResizableHandle({
  withHandle,
  className,
  "aria-label": ariaLabel = "Redimensionar painéis",
  ...props
}: ResizableHandleProps) {
  const ctx = React.use(ResizableContext);
  const showGrip = withHandle ?? ctx.withHandle;

  return (
    <RrpSeparator
      data-slot="resizable-handle"
      data-panel-group-direction={ctx.direction}
      aria-label={ariaLabel}
      className={cn(resizableHandleClasses, className)}
      {...props}
    >
      {showGrip && (
        <div
          data-slot="resizable-handle-grip"
          className="z-10 flex h-4 w-3 items-center justify-center rounded-xs border bg-border"
        >
          <GripVertical className="h-2.5 w-2.5" aria-hidden="true" />
        </div>
      )}
    </RrpSeparator>
  );
}

ResizableHandle.displayName = "ResizableHandle";

/**
 * Grupo de painéis redimensionáveis do design system PRIZM.
 *
 * **Por props:** `panels` descreve os painéis; as alças entram sozinhas entre eles.
 *
 * ```tsx
 * <ResizablePanels
 *   direction="horizontal"
 *   autoSaveId="kb-resizable-meu-workspace"
 *   panels={[
 *     { id: "sidebar", content: <Sidebar />, defaultSize: 25, minSize: 15, maxSize: 50 },
 *     { id: "main", content: <Main />, defaultSize: 75, minSize: 30 },
 *   ]}
 * />
 * ```
 *
 * **Por children:** para conteúdo grande e com estado, componha com `ResizablePanel` e
 * `ResizableHandle`.
 *
 * ```tsx
 * <ResizablePanels autoSaveId="kb-resizable-meu-workspace">
 *   <ResizablePanel id="sidebar" defaultSize={25} minSize={15} maxSize={50} className="flex flex-col">
 *     <FolderTree />
 *   </ResizablePanel>
 *   <ResizableHandle />
 *   <ResizablePanel id="main" defaultSize={75} minSize={30}>
 *     <Editor />
 *   </ResizablePanel>
 * </ResizablePanels>
 * ```
 *
 * Tamanhos em número são porcentagem. Com `autoSaveId`, o tamanho é salvo (por padrão em
 * `localStorage`) e restaurado na próxima visita. Base: `react-resizable-panels` 4.
 *
 * @see https://ui.shadcn.com/docs/components/resizable
 */
function ResizablePanels({
  panels,
  children,
  direction = "horizontal",
  withHandle = true,
  autoSaveId,
  storage,
  defaultLayout,
  onLayoutChanged,
  resizeTargetMinimumSize = DEFAULT_RESIZE_TARGET_MINIMUM_SIZE,
  className,
  ref,
  ...groupProps
}: ResizablePanelsProps & { ref?: React.Ref<HTMLDivElement> }) {
  // O hook não pode ser condicional: sem `autoSaveId`, ele recebe um armazenamento que não guarda nada.
  const saved = useDefaultLayout({
    id: autoSaveId ?? "prizm-resizable-sem-id",
    storage: autoSaveId ? (storage ?? getLocalStorage()) : noopStorage,
  });

  if (process.env.NODE_ENV !== "production") {
    if (!panels?.length && !children) {
      console.warn(
        "ResizablePanels: passe `panels` ou `ResizablePanel` como children.",
      );
    }
    if (panels?.length && children) {
      console.warn(
        "ResizablePanels: `panels` e `children` juntos; os children são ignorados.",
      );
    }
  }

  const handleLayoutChanged: NonNullable<
    ResizablePanelsProps["onLayoutChanged"]
  > = (layout, meta) => {
    if (autoSaveId) saved.onLayoutChanged(layout, meta);
    onLayoutChanged?.(layout, meta);
  };

  const content = panels?.length
    ? panels.map(({ id, content: panelContent, ...panelProps }, index) => {
        const panelId = id ?? `panel-${index}`;
        return (
          <React.Fragment key={panelId}>
            <ResizablePanel id={panelId} {...panelProps}>
              {panelContent}
            </ResizablePanel>
            {index < panels.length - 1 && <ResizableHandle />}
          </React.Fragment>
        );
      })
    : children;

  return (
    <ResizableContext value={{ direction, withHandle }}>
      <ResizablePanelGroup
        elementRef={ref}
        data-slot="resizable-panels"
        data-panel-group-direction={direction}
        orientation={direction}
        className={cn(resizableGroupClasses, className)}
        defaultLayout={
          (autoSaveId ? saved.defaultLayout : undefined) ?? defaultLayout
        }
        onLayoutChanged={handleLayoutChanged}
        resizeTargetMinimumSize={resizeTargetMinimumSize}
        {...groupProps}
      >
        {content}
      </ResizablePanelGroup>
    </ResizableContext>
  );
}

ResizablePanels.displayName = "ResizablePanels";

export { ResizablePanels, ResizablePanel, ResizableHandle };
