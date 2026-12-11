import { cn } from "../../lib/cn";
import { Label as RadixLabel } from "radix-ui";
import * as React from "react";
import { Button } from "../button";
import { Info } from "../icons";
import { Tooltip } from "../tooltip";
import { labelVariants } from "./label.styles";
import type { LabelProps } from "./label.types";

/**
 * Label do design system PRIZM.
 *
 * Rótulo acessível para inputs e outros controles de formulário.
 * Baseado em shadcn/ui Label.
 *
 * Uso recomendado:
 * ```tsx
 * <div className="flex gap-2">
 *   <input id="terms" type="checkbox" />
 *   <Label htmlFor="terms">Accept terms and conditions</Label>
 * </div>
 * ```
 *
 * Com `info`, mostra um botão de informação ao lado do texto (Tooltip no hover e no foco):
 * ```tsx
 * <Label htmlFor="cpf" info="Só os 11 números, sem pontos.">CPF</Label>
 * ```
 *
 * @see https://ui.shadcn.com/docs/components/radix/label
 */
const Label = ({
  className,
  required,
  info,
  infoLabel,
  children,
  ref,
  ...props
}: LabelProps & { ref?: React.Ref<React.ComponentRef<typeof RadixLabel.Root>> }) => {
  const label = (
    <RadixLabel.Root
      ref={ref}
      data-slot="label"
      className={cn(labelVariants(), className)}
      {...props}
    >
      {children}
      {required ? (
        <span data-slot="label-required" className="ml-0.5 text-destructive" aria-hidden="true">
          *
        </span>
      ) : null}
    </RadixLabel.Root>
  );

  if (info === undefined || info === null || info === false) return label;

  const infoName = infoLabel ?? (typeof children === "string" ? `Informações sobre ${children}` : "Informações");

  // O botão é irmão do <label>, nunca filho: botão é elemento rotulável, então dentro do <label> é
  // HTML inválido, entra no nome acessível do campo ("CPF Informações sobre CPF") e, num label sem
  // htmlFor, vira o controle do rótulo.
  // O `peer-disabled` do label só alcança irmãos do campo: com o grupo no meio, o grupo repete a
  // regra para o <label> (e só para ele, o botão de informação continua normal e operável).
  return (
    <span
      data-slot="label-group"
      className="inline-flex w-fit items-center gap-0.5 peer-disabled:[&>[data-slot=label]]:cursor-not-allowed peer-disabled:[&>[data-slot=label]]:opacity-70"
    >
      {label}
      <Tooltip content={info}>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          data-slot="label-info"
          aria-label={infoName}
        >
          <Info aria-hidden="true" />
        </Button>
      </Tooltip>
    </span>
  );
};

Label.displayName = RadixLabel.Root.displayName ?? "Label";

export { Label };
