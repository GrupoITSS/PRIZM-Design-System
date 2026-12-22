import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@grupoitss/prizm-ui/field";
import { MaskedInput, stripFieldValue, type MaskName } from "@grupoitss/prizm-ui/masked-input";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

// O MaskedInput não tem component set próprio: no Figma é o Input com o valor já formatado.
const FIGMA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=65-533";
const FIGMA_DOC_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29520-2487";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=a3da2f72-9ea6-4ebe-84ea-e06e2a74e28f&version=v1";

const meta: Meta<typeof MaskedInput> = {
  title: "Primários/MaskedInput",
  component: MaskedInput,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          "O `Input` que formata o valor enquanto a pessoa digita: CPF, CNPJ, telefone, CEP, data ou só números. " +
          "A aparência, os tamanhos e os estados são os do `Input`.\n\n" +
          "Ele **formata, mas não valida**: um CPF com dígito errado passa. Valide no formulário e mostre a mensagem com `FieldError`, dentro do `Field`.\n\n" +
          "O shadcn/ui não tem um componente equivalente.\n\n" +
          `[Input no Figma](${FIGMA_URL}) · [Seção "Com máscara" no Figma](${FIGMA_DOC_URL}) · [Artigo no CMS](${CMS_URL}).`,
      },
    },
    controls: {
      include: ["mask", "size", "placeholder", "disabled", "readOnly"],
      expanded: true,
    },
  },
  args: {
    mask: "cpf",
    size: "md",
    placeholder: "000.000.000-00",
    disabled: false,
    readOnly: false,
  },
  argTypes: {
    mask: { control: "select", options: ["cpf", "cnpj", "phone", "cep", "date", "digits"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof MaskedInput>;

/** Digite, corrija no meio e cole um valor com ou sem pontuação. */
export const Basic: Story = {
  render: (args) => (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="masked-basic">Documento</FieldLabel>
      <MaskedInput {...args} id="masked-basic" key={String(args.mask)} />
    </Field>
  ),
};

const MASCARAS: { mask: MaskName; rotulo: string; exemplo: string; ajuda: string }[] = [
  { mask: "cpf", rotulo: "CPF", exemplo: "000.000.000-00", ajuda: "11 dígitos." },
  { mask: "cnpj", rotulo: "CNPJ", exemplo: "00.000.000/0000-00", ajuda: "Aceita letras nos 12 primeiros caracteres." },
  { mask: "phone", rotulo: "Telefone", exemplo: "(00) 00000-0000", ajuda: "Fixo ou celular, com DDD." },
  { mask: "cep", rotulo: "CEP", exemplo: "00000-000", ajuda: "8 dígitos." },
  { mask: "date", rotulo: "Data", exemplo: "dd/mm/aaaa", ajuda: "Para datas que a pessoa já sabe, como nascimento." },
  { mask: "digits", rotulo: "Só números", exemplo: "0", ajuda: "Sem limite; use maxLength para limitar." },
];

/** As seis máscaras. */
export const Mascaras: Story = {
  name: "Máscaras",
  parameters: { controls: { disable: true } },
  render: () => (
    <FieldGroup className="max-w-sm">
      {MASCARAS.map(({ mask, rotulo, exemplo, ajuda }) => (
        <Field key={mask}>
          <FieldLabel htmlFor={`mascara-${mask}`}>{rotulo}</FieldLabel>
          <MaskedInput
            id={`mascara-${mask}`}
            mask={mask}
            placeholder={exemplo}
            aria-describedby={`mascara-${mask}-ajuda`}
          />
          <FieldDescription id={`mascara-${mask}-ajuda`}>{ajuda}</FieldDescription>
        </Field>
      ))}
    </FieldGroup>
  ),
};

/** `sm`, `md` e `lg`, como no `Input`. */
export const Tamanhos: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex max-w-sm flex-col gap-3">
      <MaskedInput mask="cep" size="sm" aria-label="CEP pequeno" defaultValue="74000000" />
      <MaskedInput mask="cep" size="md" aria-label="CEP médio" defaultValue="74000000" />
      <MaskedInput mask="cep" size="lg" aria-label="CEP grande" defaultValue="74000000" />
    </div>
  ),
};

/** A mensagem vem do `Field`; o campo recebe `aria-invalid` e `aria-describedby`. */
export const ComErro: Story = {
  name: "Com erro",
  parameters: { controls: { disable: true } },
  render: () => (
    <Field data-invalid className="max-w-sm">
      <FieldLabel htmlFor="masked-erro">CPF</FieldLabel>
      <MaskedInput
        id="masked-erro"
        mask="cpf"
        defaultValue="12345678900"
        aria-invalid
        aria-describedby="masked-erro-msg"
      />
      <FieldError id="masked-erro-msg">CPF inválido. Confira os números.</FieldError>
    </Field>
  ),
};

function ValorParaApiDemo() {
  const [telefone, setTelefone] = useState("+55 62 99999-8888");
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="masked-api">Telefone</FieldLabel>
      <MaskedInput
        id="masked-api"
        mask="phone"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
        aria-describedby="masked-api-valor"
      />
      <FieldDescription id="masked-api-valor">
        Enviado à API: {stripFieldValue("phone", telefone) || "vazio"}
      </FieldDescription>
    </Field>
  );
}

/** O valor que vem da API aparece formatado; `stripFieldValue` tira a pontuação no envio. */
export const ValorParaApi: Story = {
  name: "Valor da API e envio",
  parameters: { controls: { disable: true } },
  render: () => <ValorParaApiDemo />,
};
