import { Upload } from "../icons";
import { Input } from "../input";
import { Label } from "../label";
import { Spinner } from "../spinner";
import { cn } from "../../lib/cn";
import * as React from "react";
import {
  dropzoneDescriptionSmStyles,
  dropzoneDescriptionStyles,
  dropzoneIconWrapperSmStyles,
  dropzoneIconWrapperStyles,
  dropzoneInnerInputSmStyles,
  dropzoneInnerInputStyles,
  dropzoneInnerPrimaryTextSmStyles,
  dropzoneInnerPrimaryTextStyles,
  dropzoneInnerSecondaryTextStyles,
  dropzoneTextSmStyles,
  dropzoneVariants,
} from "./dropzone.styles";
import type { DropzoneProps } from "./dropzone.types";
import { formatAcceptForInput, normalizeAccept, splitFiles } from "./dropzone.utils";

/**
 * Dropzone (file upload) do design system PRIZM.
 *
 * Suporta seleção por clique e drag-and-drop, filtro por tipos (`accept`) e tamanho (`maxSize`),
 * estado visual de hover/drag ativo e texto descritivo.
 *
 * **API simplificada (recomendada):**
 * - `onFileSelect(file)` para uso de arquivo único
 * - `onFilesChange(files)` para múltiplos arquivos
 *
 * @example
 * <Dropzone
 *   accept={[".pdf", ".png", ".jpg"]}
 *   onFileSelect={(file) => console.log(file)}
 * />
 */
function Dropzone({
  className,
  size = "default",
  accept,
  maxSize,
  multiple = false,
  disabled = false,
  loading = false,
  invalid = false,
  icon,
  label = "Clique aqui",
  secondaryLabel,
  description,
  onFileSelect,
  onFilesChange,
  onInvalidFiles,
  fileInputTestId,
  uploadIconTestId,
  uploadTextTestId,
  descriptionTestId,
  ref,
  ...labelProps
}: DropzoneProps & { ref?: React.Ref<HTMLLabelElement> }) {
  const [isDragging, setIsDragging] = React.useState(false);
  /** Counts the refusals, so that the same message is announced again. */
  const [refusals, setRefusals] = React.useState(0);
  const inputId = React.useId();
  const descriptionId = React.useId();
  const textId = React.useId();
  const isSm = size === "sm";
  const hasDescription = description != null && description !== "";
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const acceptTokens = React.useMemo(() => normalizeAccept(accept), [accept]);
  const acceptAttr = React.useMemo(() => formatAcceptForInput(acceptTokens), [acceptTokens]);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const allFiles = Array.from(fileList);
    if (!allFiles.length) return;

    const { accepted, rejections } = splitFiles(allFiles, {
      tokens: acceptTokens,
      maxSize,
      multiple,
    });

    if (accepted.length) {
      onFilesChange?.(accepted);
      onFileSelect?.(accepted[0]);
    }

    if (rejections.length) {
      setRefusals((count) => count + 1);
      onInvalidFiles?.(
        rejections.map(({ file }) => file),
        rejections,
      );
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    if (disabled || loading) return;
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
    if (disabled || loading) return;
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    if (disabled || loading) return;
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    handleFiles(event.dataTransfer?.files ?? null);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled || loading) return;
    handleFiles(event.target.files);
    event.target.value = "";
  };

  React.useEffect(() => {
    if (process.env.NODE_ENV === "production" || !invalid || hasDescription) return;
    console.warn(
      "Dropzone: o estado inválido não pode depender só da cor. Passe a mensagem de erro em `description`.",
    );
  }, [invalid, hasDescription]);

  const state = disabled
    ? "disabled"
    : invalid
      ? "invalid"
      : loading
        ? "loading"
        : isDragging
          ? "active"
          : "idle";

  const showSpinner = loading && !disabled;
  const currentIcon =
    showSpinner ? (
      <Spinner size="lg" aria-label="Enviando arquivos" />
    ) : (
      (icon ?? <Upload className="size-6" />)
    );

  // The error message is announced when it appears, like FieldError. The key mounts it again on
  // each refusal: without it, screen readers may miss the change of text.
  const descriptionKey = invalid ? `error-${String(refusals)}` : "help";
  const descriptionProps = {
    id: descriptionId,
    role: invalid ? "alert" : undefined,
    "data-testid": descriptionTestId,
  };

  const resolvedSecondaryLabel =
    secondaryLabel === undefined ? "ou arraste os arquivos nesta área" : secondaryLabel;

  const text = (
    <span id={textId} className={isSm ? dropzoneInnerInputSmStyles : dropzoneInnerInputStyles}>
      <span
        className={cn(dropzoneInnerPrimaryTextStyles, isSm && dropzoneInnerPrimaryTextSmStyles)}
        data-testid={uploadTextTestId}
      >
        {label}
      </span>{" "}
      {resolvedSecondaryLabel !== "" && (
        <span className={dropzoneInnerSecondaryTextStyles}>{resolvedSecondaryLabel}</span>
      )}
    </span>
  );

  return (
    <div className="flex w-full flex-col items-center">
      <Label
        ref={ref}
        htmlFor={inputId}
        data-slot="dropzone"
        data-state={state}
        data-size={size}
        className={cn(dropzoneVariants({ size, state }), className)}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        aria-disabled={disabled || undefined}
        aria-busy={loading || undefined}
        {...labelProps}
      >
        <div
          className={cn(dropzoneIconWrapperStyles, isSm && dropzoneIconWrapperSmStyles)}
          aria-hidden={showSpinner ? undefined : true}
          data-testid={uploadIconTestId}
        >
          {currentIcon}
        </div>

        {isSm ? (
          <span className={dropzoneTextSmStyles}>
            {text}
            {hasDescription && (
              <span
                key={descriptionKey}
                {...descriptionProps}
                className={cn(dropzoneDescriptionStyles, dropzoneDescriptionSmStyles)}
              >
                {description}
              </span>
            )}
          </span>
        ) : (
          text
        )}

        <Input
          ref={inputRef}
          id={inputId}
          type="file"
          className="sr-only"
          accept={acceptAttr}
          multiple={multiple}
          disabled={disabled || loading}
          aria-invalid={invalid || undefined}
          // In `sm` the description is inside the label: name the field only by the text, so the
          // description is not read twice.
          aria-labelledby={isSm ? textId : undefined}
          aria-describedby={hasDescription ? descriptionId : undefined}
          onChange={handleInputChange}
          data-testid={fileInputTestId}
        />
      </Label>

      {hasDescription && !isSm && (
        <p key={descriptionKey} {...descriptionProps} className={dropzoneDescriptionStyles}>
          {description}
        </p>
      )}
    </div>
  );
}

Dropzone.displayName = "Dropzone";

export { Dropzone };
