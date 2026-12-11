import type * as React from "react";
import type { LabelVariantProps } from "./label.styles";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement>, LabelVariantProps {
  /** When true, renders a red asterisk after the label text. */
  required?: boolean;
  /**
   * Informação curta sobre o campo. Com ela, o Label mostra um botão de ícone (Info) ao lado do texto
   * e o conteúdo abre num Tooltip, no hover e no foco do teclado. O botão fica fora do `<label>`:
   * botão dentro de rótulo é HTML inválido e entra no nome do campo ("CPF Informações sobre CPF").
   * Para texto longo, link ou toque, use um Popover com o mesmo botão. O que o usuário
   * precisa para preencher vai no `FieldDescription`, não aqui.
   */
  info?: React.ReactNode;
  /**
   * Nome acessível do botão de informação. Padrão: "Informações sobre {texto do rótulo}" quando o rótulo é
   * texto, ou "Informações". Passe o seu quando o rótulo for um elemento ou o texto estiver em outro idioma.
   */
  infoLabel?: string;
}
