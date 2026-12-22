import { Button } from "@grupoitss/prizm-ui/button";
import {
  getCroppedImage,
  type ImageCropArea,
  ImageCropper,
} from "@grupoitss/prizm-ui/image-cropper";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { IMAGEM_EXEMPLO } from "./image-cropper.exemplo";

// Rastreabilidade: o set no [PRIZM] Componentes, o frame de documentação e o artigo no CMS.
const FIGMA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29556-3128";
const FIGMA_DOC_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29559-2385";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=17e697cb-b403-4ae4-967c-e686bb9eb0dc&version=v1";

const meta: Meta<typeof ImageCropper> = {
  title: "Primários/ImageCropper",
  component: ImageCropper,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          "Recorte de imagem com zoom, para foto de perfil e logo. Mostra a imagem com a área de recorte por cima e informa a área escolhida em `onAreaChange`. O arquivo só é gerado quando você chama `getCroppedImage`, por exemplo no botão Aplicar.\n\n" +
          "- **Mover:** arraste, use as setas do teclado (com Shift, mais devagar) ou clique no ponto que deve ir para o centro.\n" +
          "- **Zoom:** slider, botões, roda do mouse ou pinça.\n" +
          "- O campo completo, com escolha do arquivo e janela, é a composição **PhotoUpload**.\n\n" +
          `[Componente no Figma](${FIGMA_URL}) · [Documentação no Figma](${FIGMA_DOC_URL}) · [Artigo no CMS](${CMS_URL})`,
      },
    },
  },
  args: { image: IMAGEM_EXEMPLO, shape: "circle", aspect: 1, maxZoom: 3, disabled: false },
  argTypes: {
    image: { control: "text", description: "Endereço da imagem: `blob:`, `data:` ou um com CORS." },
    shape: {
      control: "select",
      options: ["circle", "rectangle"],
      description: "Formato da área. Só visual: o resultado é sempre retangular.",
    },
    aspect: { control: "number", description: "Largura ÷ altura da área." },
    maxZoom: { control: "number", description: "Zoom máximo, em vezes." },
    disabled: { control: "boolean", description: "Bloqueia mover e dar zoom." },
    onAreaChange: { action: "areaChange", description: "Área escolhida, em px da imagem original." },
    onImageError: { action: "imageError", description: "A imagem não carregou." },
    labels: { control: "object", description: "Textos lidos pelo leitor de tela." },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ImageCropper>;

export const Playground: Story = {};

/** Logo: área retangular, com a proporção que a tela pede. */
export const Retangular: Story = { args: { shape: "rectangle", aspect: 3 } };

export const Desabilitado: Story = { args: { disabled: true } };

/** `getCroppedImage` gera o arquivo no tamanho pedido em `width`. */
export const GerarArquivo: Story = {
  name: "Gerar o arquivo",
  render: function Render(args) {
    const [area, setArea] = useState<ImageCropArea>();
    const [resultado, setResultado] = useState<{ url: string; texto: string }>();

    // Libera a memória do resultado anterior.
    useEffect(
      () => () => {
        if (resultado) URL.revokeObjectURL(resultado.url);
      },
      [resultado],
    );

    const gerar = async () => {
      if (!area) return;
      const arquivo = await getCroppedImage(args.image, area, { width: 256, type: "image/jpeg" });
      setResultado({
        url: URL.createObjectURL(arquivo),
        texto: `${arquivo.type}, 256px de largura, ${String(Math.round(arquivo.size / 1024))} KB`,
      });
    };

    return (
      <div className="flex flex-col items-start gap-4">
        <ImageCropper {...args} onAreaChange={setArea} />
        <Button onClick={() => void gerar()}>Aplicar</Button>
        {resultado && (
          <figure className="flex items-center gap-4">
            <img src={resultado.url} alt="Resultado do recorte" className="size-24 rounded-full" />
            <figcaption className="text-body-sm text-muted-foreground">{resultado.texto}</figcaption>
          </figure>
        )}
      </div>
    );
  },
};
