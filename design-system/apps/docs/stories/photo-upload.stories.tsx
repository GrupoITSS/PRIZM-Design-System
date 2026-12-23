import { Avatar } from "@grupoitss/prizm-ui/avatar";
import { Button } from "@grupoitss/prizm-ui/button";
import { Dialog } from "@grupoitss/prizm-ui/dialog";
import { Dropzone, type DropzoneRejectionReason } from "@grupoitss/prizm-ui/dropzone";
import { FieldDescription, FieldError, FieldTitle } from "@grupoitss/prizm-ui/field";
import { Trash2, Upload } from "@grupoitss/prizm-ui/icons";
import {
  getCroppedImage,
  type ImageCropArea,
  ImageCropper,
} from "@grupoitss/prizm-ui/image-cropper";
import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { IMAGEM_EXEMPLO } from "./image-cropper.exemplo";

// Rastreabilidade: a composição e a janela no Figma, e o artigo no CMS.
const FIGMA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29556-6552";
const FIGMA_JANELA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29556-6669";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=6baffab6-d5bb-434a-b322-24583ce2feac&version=v1";

const FORMATOS = ["image/png", "image/jpeg", "image/webp"];
const LIMITE = 5 * 1024 * 1024;
const AJUDA = "PNG, JPG ou WebP, até 5 MB";
const RECUSAS: Record<DropzoneRejectionReason, string> = {
  type: "O arquivo precisa ser PNG, JPG ou WebP.",
  size: "O arquivo passa de 5 MB.",
  count: "Envie uma imagem por vez.",
};

interface PhotoUploadProps {
  /** Nome do campo: "Foto de perfil", "Logo da empresa". */
  rotulo: string;
  /** Iniciais mostradas sem imagem. */
  iniciais: string;
  /** `pessoa`: redonda, em JPEG. `logo`: quadrada, em PNG, que mantém a transparência. */
  tipo?: "pessoa" | "logo";
  /** Endereço da imagem salva. */
  valor?: string;
  enviando?: boolean;
  erro?: string;
  onSalvar: (arquivo: File) => void;
  onRemover: () => void;
}

/** Composição PhotoUpload: copie para o produto e ajuste os formatos, o limite e o tamanho final. */
function PhotoUpload({
  rotulo,
  iniciais,
  tipo = "pessoa",
  valor,
  enviando = false,
  erro,
  onSalvar,
  onRemover,
}: PhotoUploadProps) {
  const id = React.useId();
  const escolherRef = React.useRef<HTMLButtonElement>(null);
  const [aberto, setAberto] = React.useState(false);
  const [imagem, setImagem] = React.useState<string>();
  const [area, setArea] = React.useState<ImageCropArea>();
  const [recusa, setRecusa] = React.useState<string>();
  const [aplicando, setAplicando] = React.useState(false);
  // O recorte em andamento. Vazio depois de fechar, para o resultado atrasado não ser salvo.
  const recorteRef = React.useRef<symbol>(undefined);

  // Libera a memória da imagem escolhida ao trocar, fechar ou sair da tela.
  React.useEffect(
    () => () => {
      if (imagem?.startsWith("blob:")) URL.revokeObjectURL(imagem);
    },
    [imagem],
  );

  // Sair da tela também abandona o recorte.
  React.useEffect(
    () => () => {
      recorteRef.current = undefined;
    },
    [],
  );

  const recomecar = (mensagem?: string) => {
    recorteRef.current = undefined;
    setAplicando(false);
    setImagem(undefined);
    setArea(undefined);
    setRecusa(mensagem);
  };

  const mudarJanela = (abrir: boolean) => {
    setAberto(abrir);
    recomecar();
  };

  const aplicar = async () => {
    // A ref barra o segundo clique, que pode chegar antes de o botão desabilitar.
    if (!imagem || !area || recorteRef.current) return;
    const este = Symbol("recorte");
    recorteRef.current = este;
    setAplicando(true);
    const formato = tipo === "pessoa" ? "image/jpeg" : "image/png";
    let recorte: Blob;
    try {
      recorte = await getCroppedImage(imagem, area, { width: 512, type: formato });
    } catch {
      if (recorteRef.current === este) recomecar("Não foi possível recortar a imagem. Tente outra.");
      return;
    }
    if (recorteRef.current !== este) return;
    mudarJanela(false);
    onSalvar(new File([recorte], tipo === "pessoa" ? "foto.jpg" : "logo.png", { type: formato }));
  };

  return (
    <div role="group" aria-labelledby={`${id}-rotulo`} className="flex items-start gap-4">
      <Avatar
        size="xl"
        shape={tipo === "pessoa" ? "circle" : "square"}
        src={valor}
        alt=""
        fallback={iniciais}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <FieldTitle id={`${id}-rotulo`}>{rotulo}</FieldTitle>
        <div className="flex flex-wrap gap-2">
          <Dialog
            open={aberto}
            onOpenChange={mudarJanela}
            trigger={
              <Button
                ref={escolherRef}
                type="button"
                variant="outline"
                loading={enviando}
                aria-describedby={`${id}-ajuda`}
              >
                {!enviando && <Upload aria-hidden />}
                {enviando ? "Enviando" : valor ? "Trocar imagem" : "Escolher imagem"}
              </Button>
            }
            size="md"
            title={imagem ? "Ajustar imagem" : "Adicionar imagem"}
            description={
              imagem ? "Arraste para mover a imagem e use o zoom para ajustar." : undefined
            }
            body={
              imagem ? (
                <ImageCropper
                  image={imagem}
                  shape={tipo === "pessoa" ? "circle" : "rectangle"}
                  disabled={aplicando}
                  onAreaChange={setArea}
                  onImageError={() => {
                    recomecar("Não foi possível abrir a imagem. Tente outra.");
                  }}
                />
              ) : (
                <Dropzone
                  size="sm"
                  accept={FORMATOS}
                  maxSize={LIMITE}
                  label="Clique para procurar"
                  secondaryLabel="ou arraste a imagem aqui"
                  invalid={Boolean(recusa)}
                  description={recusa ?? AJUDA}
                  onFileSelect={(arquivo) => {
                    setRecusa(undefined);
                    setImagem(URL.createObjectURL(arquivo));
                  }}
                  onInvalidFiles={(_, recusados) => {
                    setRecusa(RECUSAS[recusados[0].reason]);
                  }}
                />
              )
            }
            footer={
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    mudarJanela(false);
                  }}
                >
                  Cancelar
                </Button>
                {imagem && (
                  <Button
                    type="button"
                    disabled={!area}
                    loading={aplicando}
                    onClick={() => void aplicar()}
                  >
                    Aplicar
                  </Button>
                )}
              </>
            }
          />
          {valor && !enviando && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                onRemover();
                // O botão some: o foco volta para o que fica.
                escolherRef.current?.focus();
              }}
            >
              <Trash2 aria-hidden />
              Remover
            </Button>
          )}
        </div>
        {erro ? (
          <FieldError id={`${id}-ajuda`}>{erro}</FieldError>
        ) : (
          <FieldDescription id={`${id}-ajuda`}>{AJUDA}</FieldDescription>
        )}
      </div>
    </div>
  );
}

/** Guarda a imagem na própria tela. No produto, `onSalvar` envia o arquivo e devolve o endereço. */
function Exemplo({
  inicial,
  ...props
}: Omit<PhotoUploadProps, "valor" | "onSalvar" | "onRemover"> & { inicial?: string }) {
  const [valor, setValor] = React.useState(inicial);
  return (
    <PhotoUpload
      {...props}
      valor={valor}
      onSalvar={(arquivo) => {
        setValor(URL.createObjectURL(arquivo));
      }}
      onRemover={() => {
        setValor(undefined);
      }}
    />
  );
}

const meta: Meta<typeof Exemplo> = {
  title: "Compositions/PhotoUpload",
  component: Exemplo,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          "Composição para trocar a foto de uma pessoa ou o logo de uma empresa: Avatar, Button, Dialog, Dropzone e ImageCropper. Não é um componente do pacote: copie o código da story e ajuste os formatos, o limite e o tamanho final.\n\n" +
          "- A pessoa escolhe a imagem, ajusta o recorte e confirma em Aplicar. Cancelar mantém a imagem anterior.\n" +
          "- `tipo=\"pessoa\"` recorta em círculo e gera JPEG; `tipo=\"logo\"` recorta em quadrado e gera PNG, que mantém a transparência.\n" +
          "- Uma imagem corrompida volta para a escolha, com a mensagem de erro.\n\n" +
          `[Composição no Figma](${FIGMA_URL}) · [Janela no Figma](${FIGMA_JANELA_URL}) · [Artigo no CMS](${CMS_URL})`,
      },
    },
  },
  args: { rotulo: "Foto de perfil", iniciais: "AS", tipo: "pessoa" },
  argTypes: {
    tipo: { control: "select", options: ["pessoa", "logo"] },
    enviando: { control: "boolean" },
    erro: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Exemplo>;

export const FotoDePerfil: Story = { name: "Foto de perfil" };

export const ComImagem: Story = { name: "Com imagem", args: { inicial: IMAGEM_EXEMPLO } };

export const LogoDaEmpresa: Story = {
  name: "Logo da empresa",
  args: { rotulo: "Logo da empresa", iniciais: "IT", tipo: "logo" },
};

export const Enviando: Story = { args: { enviando: true } };

export const ComErro: Story = {
  name: "Com erro",
  args: { erro: "Não foi possível salvar a imagem. Tente de novo." },
};
