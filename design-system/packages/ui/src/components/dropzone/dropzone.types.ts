import type * as React from "react";
import type { DropzoneVariantProps } from "./dropzone.styles";

/** Why a file was rejected: type (`accept`), size (`maxSize`) or more than one file without `multiple`. */
export type DropzoneRejectionReason = "type" | "size" | "count";

export interface DropzoneRejection {
  file: File;
  reason: DropzoneRejectionReason;
}

export interface DropzoneProps
  extends
    Omit<React.LabelHTMLAttributes<HTMLLabelElement>, "onDrop" | "onDragOver" | "onDragLeave">,
    Omit<DropzoneVariantProps, "state" | "size"> {
  /**
   * `default`: tall area with the icon above the text. `sm`: low strip for forms and dialogs,
   * with the icon on the left and the description inside the area. Same as Size in Figma.
   * @default "default"
   */
  size?: "default" | "sm";
  /**
   * Accepted file types/extensions.
   * Can be a CSV string (e.g. ".pdf,.png,image/*") or an array.
   * When provided, only matching files trigger callbacks.
   * Also applied to the underlying `<input type="file" accept="..." />`.
   */
  accept?: string | string[];
  /**
   * Maximum size of each file, in bytes. Larger files go to `onInvalidFiles` with the reason
   * `size`. Say the limit in `description`.
   * @example 5 * 1024 * 1024 // 5 MB
   */
  maxSize?: number;
  /**
   * Allow selecting/dropping multiple files. When false and several files are dropped, only the
   * first accepted one is delivered; the others go to `onInvalidFiles` with the reason `count`.
   * @default false
   */
  multiple?: boolean;
  /**
   * When true, the dropzone is not interactive and drag/click are disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * Visual loading state. Most útil para indicar upload em andamento.
   * Quando true, mostra ícone LoaderCircle e aplica estilos de carregando.
   * @default false
   */
  loading?: boolean;
  /**
   * Visual invalid/error state. Útil para exibir erro de validação externo.
   * Também aplica `aria-invalid="true"` no campo de arquivo e avisa no console, em desenvolvimento, quando não há mensagem em `description`.
   * @default false
   */
  invalid?: boolean;
  /**
   * Optional icon rendered inside the circular icon wrapper.
   * Defaults to a generic file icon from the PRIZM icon set.
   */
  icon?: React.ReactNode;
  /**
   * Primary text shown inside the "input-like" container (e.g. "Clique aqui").
   * @default "Clique aqui"
   */
  label?: React.ReactNode;
  /**
   * Secondary text shown next to the primary text (e.g. "ou arraste os arquivos nesta área").
   * @default "ou arraste os arquivos nesta área"
   */
  secondaryLabel?: React.ReactNode;
  /**
   * Optional helper/description text rendered below the dropzone (e.g. "Arquivos permitidos: .pdf, .png").
   * With `size="sm"`, it is rendered inside the area.
   * When not provided, nothing is rendered — no automatic text from `accept`.
   * Ligado ao campo por `aria-describedby`. Com `invalid`, use-o para a mensagem de erro.
   */
  description?: React.ReactNode;
  /**
   * Called with the first accepted file (sugar for single-file use cases).
   * For multi-file mode, prefer `onFilesChange`.
   */
  onFileSelect?: (file: File) => void;
  /**
   * Called with all accepted files (after drag-and-drop or file selection).
   */
  onFilesChange?: (files: File[]) => void;
  /**
   * Called when one or more files are rejected by `accept`, `maxSize` or for being more than one
   * without `multiple`. `rejections` brings the reason of each file, to write the error message.
   */
  onInvalidFiles?: (files: File[], rejections: DropzoneRejection[]) => void;
  /** Optional `data-testid` on the file input (e2e / unit tests). */
  fileInputTestId?: string;
  /** Optional `data-testid` on the icon wrapper. */
  uploadIconTestId?: string;
  /** Optional `data-testid` on the primary label text. */
  uploadTextTestId?: string;
  /** Optional `data-testid` on the description paragraph below the dropzone. */
  descriptionTestId?: string;
}
