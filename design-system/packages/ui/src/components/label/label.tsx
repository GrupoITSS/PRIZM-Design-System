import { cn } from "../../lib/cn";
import { Label as RadixLabel } from "radix-ui";
import * as React from "react";
import { Info } from "lucide-react";
import { Button } from "../button";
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
 * Com `help`, mostra um botão de ajuda ao lado do texto (Tooltip no hover e no foco):
 * ```tsx
 * <Label htmlFor="cpf" help="Só os 11 números, sem pontos.">CPF</Label>
 * ```
 *
 * @see https://ui.shadcn.com/docs/components/radix/label
 */
const Label = ({
  className,
  required,
  help,
  helpLabel,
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

  if (help === undefined || help === null || help === false) return label;

  const helpName = helpLabel ?? (typeof children === "string" ? `Ajuda sobre ${children}` : "Ajuda");

  // O botão é irmão do <label>, nunca filho: botão é elemento rotulável, então dentro do <label> é
  // HTML inválido, entra no nome acessível do campo ("CPF Ajuda sobre CPF") e, num label sem
  // htmlFor, vira o controle do rótulo.
  // O `peer-disabled` do label só alcança irmãos do campo: com o grupo no meio, o grupo repete a
  // regra para o <label> (e só para ele, o botão de ajuda continua normal e operável).
  return (
    <span
      data-slot="label-group"
      className="inline-flex w-fit items-center gap-0.5 peer-disabled:[&>[data-slot=label]]:cursor-not-allowed peer-disabled:[&>[data-slot=label]]:opacity-70"
    >
      {label}
      <Tooltip content={help}>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          data-slot="label-help"
          aria-label={helpName}
        >
          <Info aria-hidden="true" />
        </Button>
      </Tooltip>
    </span>
  );
};

Label.displayName = RadixLabel.Root.displayName ?? "Label";

export { Label };
