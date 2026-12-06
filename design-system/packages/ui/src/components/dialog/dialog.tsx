import { Button } from "../button";
import { Input } from "../input";
import { cn } from "../../lib/cn";
import { X } from "../icons";
import { Dialog as RadixDialog } from "radix-ui";
import * as React from "react";
import {
  dialogBodyStyles,
  dialogClosePlainStyles,
  dialogOverlayNonModalStyles,
  dialogCloseStyles,
  dialogConfirmLabelStyles,
  dialogConfirmSectionStyles,
  dialogContentVariants,
  dialogDescriptionStyles,
  dialogFooterActionsStyles,
  dialogFooterLeadingStyles,
  dialogFooterStyles,
  dialogHeaderStyles,
  dialogOverlayStyles,
  dialogTitleRowStyles,
  dialogTitleStyles,
} from "./dialog.styles";
import type {
  DialogBodyProps,
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogOverlayProps,
  DialogPortalProps,
  DialogProps,
  DialogTitleProps,
  DialogTitleRowProps,
  DialogTriggerProps,
} from "./dialog.types";
import { matchesConfirmText } from "./dialog.utils";

/**
 * Dialog (root). Modal genérico para exibir conteúdo sobre a interface atual.
 *
 * **API recomendada (props diretas):**
 *
 * ```tsx
 * <Dialog
 *   trigger={<Button variant="outline">Open Dialog</Button>}
 *   title="Edit profile"
 *   description="Make changes to your profile here. Click save when you're done."
 *   body={
 *     <FieldGroup>
 *       <Field>...</Field>
 *     </FieldGroup>
 *   }
 *   footer={
 *     <>
 *       <Button variant="outline">Cancel</Button>
 *       <Button>Save changes</Button>
 *     </>
 *   }
 * />
 * ```
 *
 * **API de composição (escape hatch):**
 *
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>...</DialogTrigger>
 *   <DialogContent>...</DialogContent>
 * </Dialog>
 * ```
 *
 * @see https://ui.shadcn.com/docs/components/radix/dialog
 */
/**
 * O `modal` do Root, para o `DialogContent` saber se precisa do próprio overlay: o Radix não
 * renderiza o `Dialog.Overlay` com `modal={false}` (pedido 13 do CMS).
 */
const DialogModalContext = React.createContext(true);

function DialogRoot({
  trigger,
  title,
  titleAdornment,
  description,
  body,
  footer,
  footerLeading,
  showCloseButton,
  closeLabel,
  size,
  height,
  contentClassName,
  confirmInput,
  onConfirmValidityChange,
  open,
  onOpenChange,
  children,
  ...props
}: DialogProps) {
  const confirmInputId = React.useId();
  const [confirmValue, setConfirmValue] = React.useState("");

  const useSimplifiedAPI =
    trigger !== undefined ||
    title !== undefined ||
    titleAdornment !== undefined ||
    description !== undefined ||
    body !== undefined ||
    footer !== undefined ||
    footerLeading !== undefined ||
    confirmInput !== undefined;

  const isConfirmValid = confirmInput
    ? matchesConfirmText(confirmValue, confirmInput.expectedValue)
    : true;

  React.useEffect(() => {
    onConfirmValidityChange?.(isConfirmValid);
  }, [isConfirmValid, onConfirmValidityChange]);

  const resetConfirmValue = React.useCallback(() => {
    setConfirmValue("");
  }, []);

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (!nextOpen) {
        resetConfirmValue();
      }
      onOpenChange?.(nextOpen);
    },
    [onOpenChange, resetConfirmValue],
  );

  if (useSimplifiedAPI) {
    return (
      <DialogModalContext value={props.modal ?? true}>
        <RadixDialog.Root {...props} open={open} onOpenChange={handleOpenChange}>
          {Boolean(trigger) && <DialogTrigger asChild>{trigger}</DialogTrigger>}
          <DialogContent
            showCloseButton={showCloseButton}
            closeLabel={closeLabel}
            size={size}
            height={height}
            className={contentClassName}
          >
            {Boolean(title || description || titleAdornment) && (
              <DialogHeader>
                {titleAdornment ? (
                  <DialogTitleRow>
                    {Boolean(title) && <DialogTitle>{title}</DialogTitle>}
                    <div data-slot="dialog-title-adornment" className="flex items-center gap-2">
                      {titleAdornment}
                    </div>
                  </DialogTitleRow>
                ) : (
                  Boolean(title) && <DialogTitle>{title}</DialogTitle>
                )}
                {Boolean(description) && <DialogDescription>{description}</DialogDescription>}
              </DialogHeader>
            )}
            {Boolean(body || confirmInput) && (
              <DialogBody>
                {body}
                {confirmInput && (
                  <div className={dialogConfirmSectionStyles}>
                    <p
                      id={`${confirmInputId}-label`}
                      className={dialogConfirmLabelStyles}
                      onCopy={(event) => event.preventDefault()}
                      onCut={(event) => event.preventDefault()}
                    >
                      {confirmInput.label}
                    </p>
                    <Input
                      id={confirmInputId}
                      value={confirmValue}
                      onChange={(event) => setConfirmValue(event.target.value)}
                      placeholder={confirmInput.placeholder ?? confirmInput.expectedValue}
                      aria-labelledby={`${confirmInputId}-label`}
                      autoComplete="off"
                      size="sm"
                    />
                  </div>
                )}
              </DialogBody>
            )}
            {footerLeading ? (
              <DialogFooter>
                <div data-slot="dialog-footer-leading" className={dialogFooterLeadingStyles}>
                  {footerLeading}
                </div>
                {Boolean(footer) && (
                  <div data-slot="dialog-footer-actions" className={dialogFooterActionsStyles}>
                    {footer}
                  </div>
                )}
              </DialogFooter>
            ) : (
              Boolean(footer) && <DialogFooter>{footer}</DialogFooter>
            )}
          </DialogContent>
        </RadixDialog.Root>
      </DialogModalContext>
    );
  }

  return (
    <DialogModalContext value={props.modal ?? true}>
      <RadixDialog.Root open={open} onOpenChange={handleOpenChange} {...props}>
        {children}
      </RadixDialog.Root>
    </DialogModalContext>
  );
}

const Dialog = DialogRoot;

const DialogTrigger = ({
  className,
  ref,
  ...props
}: DialogTriggerProps & { ref?: React.Ref<React.ComponentRef<typeof RadixDialog.Trigger>> }) => (
  <RadixDialog.Trigger ref={ref} data-slot="dialog-trigger" className={cn(className)} {...props} />
);
DialogTrigger.displayName = RadixDialog.Trigger.displayName ?? "DialogTrigger";

const DialogPortal = (props: DialogPortalProps) => <RadixDialog.Portal {...props} />;
DialogPortal.displayName = "DialogPortal";

const DialogOverlay = ({
  className,
  ref,
  ...props
}: DialogOverlayProps & { ref?: React.Ref<React.ComponentRef<typeof RadixDialog.Overlay>> }) => (
  <RadixDialog.Overlay
    ref={ref}
    data-slot="dialog-overlay"
    className={cn(dialogOverlayStyles, className)}
    {...props}
  />
);
DialogOverlay.displayName = RadixDialog.Overlay.displayName ?? "DialogOverlay";

const DialogClose = ({
  className,
  ref,
  ...props
}: DialogCloseProps & { ref?: React.Ref<React.ComponentRef<typeof RadixDialog.Close>> }) => (
  <RadixDialog.Close ref={ref} data-slot="dialog-close" className={cn(className)} {...props} />
);
DialogClose.displayName = RadixDialog.Close.displayName ?? "DialogClose";

const DialogContent = ({
  className,
  children,
  portalProps,
  showCloseButton = true,
  closeLabel = "Fechar",
  size = "lg",
  height = "auto",
  variant = "card",
  overlayClassName,
  ref,
  ...props
}: DialogContentProps & { ref?: React.Ref<React.ComponentRef<typeof RadixDialog.Content>> }) => {
  const modal = React.use(DialogModalContext);
  return (
    <DialogPortal {...portalProps}>
      {modal ? (
        <DialogOverlay className={overlayClassName} />
      ) : (
        // Fora do modo modal o Radix não renderiza o Overlay: este escurece sem bloquear a página.
        <div
          data-slot="dialog-overlay"
          data-state="open"
          aria-hidden="true"
          className={cn(dialogOverlayStyles, dialogOverlayNonModalStyles, overlayClassName)}
        />
      )}
      <RadixDialog.Content
        ref={ref}
        data-slot="dialog-content"
        data-size={size}
        data-height={height}
        data-variant={variant}
        className={cn(dialogContentVariants({ size, height, variant }), className)}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogClose asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={closeLabel}
              data-slot="dialog-close-button"
              className={cn(dialogCloseStyles, variant === "plain" && dialogClosePlainStyles)}
            >
              <X aria-hidden="true" />
            </Button>
          </DialogClose>
        )}
      </RadixDialog.Content>
    </DialogPortal>
  );
};
DialogContent.displayName = RadixDialog.Content.displayName ?? "DialogContent";

const DialogHeader = ({ className, ...props }: DialogHeaderProps) => (
  <div data-slot="dialog-header" className={cn(dialogHeaderStyles, className)} {...props} />
);
DialogHeader.displayName = "DialogHeader";

/**
 * Linha do título, para pôr um status ou uma ação ao lado do `DialogTitle` na composição.
 * Na API por props, use `titleAdornment`.
 */
const DialogTitleRow = ({ className, ...props }: DialogTitleRowProps) => (
  <div data-slot="dialog-title-row" className={cn(dialogTitleRowStyles, className)} {...props} />
);
DialogTitleRow.displayName = "DialogTitleRow";

/**
 * Corpo do Dialog: a única parte que rola quando o conteúdo passa da altura máxima. Cabeçalho e
 * rodapé ficam fixos. Na API por props, o `body` (e o `confirmInput`) já vêm dentro dele.
 */
const DialogBody = ({ className, ...props }: DialogBodyProps) => (
  <div data-slot="dialog-body" className={cn(dialogBodyStyles, className)} {...props} />
);
DialogBody.displayName = "DialogBody";

const DialogFooter = ({ className, ...props }: DialogFooterProps) => (
  <div data-slot="dialog-footer" className={cn(dialogFooterStyles, className)} {...props} />
);
DialogFooter.displayName = "DialogFooter";

const DialogTitle = ({
  className,
  ref,
  ...props
}: DialogTitleProps & { ref?: React.Ref<React.ComponentRef<typeof RadixDialog.Title>> }) => (
  <RadixDialog.Title
    ref={ref}
    data-slot="dialog-title"
    className={cn(dialogTitleStyles, className)}
    {...props}
  />
);
DialogTitle.displayName = RadixDialog.Title.displayName ?? "DialogTitle";

const DialogDescription = ({
  className,
  ref,
  ...props
}: DialogDescriptionProps & {
  ref?: React.Ref<React.ComponentRef<typeof RadixDialog.Description>>;
}) => (
  <RadixDialog.Description
    ref={ref}
    data-slot="dialog-description"
    className={cn(dialogDescriptionStyles, className)}
    {...props}
  />
);
DialogDescription.displayName = RadixDialog.Description.displayName ?? "DialogDescription";

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTitleRow,
  DialogTrigger,
};
