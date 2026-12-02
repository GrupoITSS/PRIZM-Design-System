import type * as React from "react";
import type { AlertDialog as RadixAlertDialog } from "radix-ui";

export type AlertDialogActionVariant = "default" | "destructive";

interface AlertDialogBaseProps extends React.ComponentPropsWithoutRef<
  typeof RadixAlertDialog.Root
> {
  /**
   * Dialog description. **Highly recommended for accessibility**.
   * Provides context and consequences of the action.
   * @example "This action cannot be undone. This will permanently delete your account."
   */
  description?: React.ReactNode;
  /**
   * Decorative icon shown in AlertDialogMedia (64px square, icon at 32px).
   * Above the title on mobile; to its left from 640px.
   * @example <Trash2 />
   */
  icon?: React.ReactNode;
  /**
   * Cancel button text. Optional.
   * @default "Cancelar"
   */
  cancelText?: string;
  /**
   * Action button text. Optional.
   * @default "Continuar"
   */
  actionText?: string;
  /**
   * Action button text while `onAction` is running (returned Promise pending).
   * Without it, `actionText` stays.
   * @example "Excluindo…"
   */
  actionLoadingText?: string;
  /**
   * Action button variant. `destructive` also paints the media (icon) in the destructive tone.
   * Focus on open stays on Cancel in both variants.
   * @default "default"
   */
  actionVariant?: AlertDialogActionVariant;
  /**
   * Callback when the action button is clicked. Optional.
   * - Returns nothing: the dialog closes right away.
   * - Returns a Promise: the action shows `loading` (and `actionLoadingText`), Cancel and Esc
   *   are blocked, and the dialog closes only when it resolves. If it rejects, the dialog
   *   stays open so the user can try again; handle the error (e.g. a toast) inside `onAction`.
   */
  onAction?: () => void | Promise<unknown>;
  /**
   * Callback when the dialog is cancelled: Cancel button or Escape. Optional.
   * Dialog will close automatically after execution.
   */
  onCancel?: () => void;
}

/**
 * Simplified API (props) or composition (children).
 * With `trigger`, `title` is required: without it the dialog has no accessible name.
 */
export type AlertDialogProps = AlertDialogBaseProps &
  (
    | {
        /**
         * Trigger element that opens the dialog (e.g. a Button).
         * @example <Button variant="destructive">Delete</Button>
         */
        trigger?: React.ReactNode;
        /**
         * Dialog title. **Required** in the simplified API: it names the dialog (ARIA).
         * Should be a clear, concise question or statement.
         * @example "Are you sure?"
         */
        title: React.ReactNode;
      }
    | {
        trigger?: undefined;
        title?: undefined;
      }
  );

export type AlertDialogTriggerProps = React.ComponentPropsWithoutRef<
  typeof RadixAlertDialog.Trigger
>;

export interface AlertDialogContentProps extends Omit<
  React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Content>,
  "className"
> {
  className?: string;
}

export type AlertDialogHeaderProps = React.HTMLAttributes<HTMLDivElement>;

export type AlertDialogFooterProps = React.HTMLAttributes<HTMLDivElement>;

export interface AlertDialogMediaProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Tone of the media. `destructive`: color/destructive-weak background, icon in color/destructive.
   * @default "default"
   */
  variant?: AlertDialogActionVariant;
}

export type AlertDialogTitleProps = React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Title>;

export type AlertDialogDescriptionProps = React.ComponentPropsWithoutRef<
  typeof RadixAlertDialog.Description
>;

export type AlertDialogActionProps = React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Action>;

export type AlertDialogCancelProps = React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Cancel>;
