import type { Meta, StoryObj } from "@storybook/react-vite";
import { AspectRatio } from "@grupoitss/prizm-ui/aspect-ratio";
import { ASPECT_RATIO_PRESETS } from "@grupoitss/prizm-ui/aspect-ratio";

const presetOptions = Object.keys(ASPECT_RATIO_PRESETS) as (keyof typeof ASPECT_RATIO_PRESETS)[];

const meta: Meta<typeof AspectRatio> = {
  title: "Primários/AspectRatio",
  component: AspectRatio,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          "Mantém a proporção do conteúdo (imagem, vídeo, mapa), sobre o Radix AspectRatio. Use `ratioPreset` pelo nome (\"16:9\", \"1:1\"…) ou `ratio` como número; se vierem os dois, vale o `ratioPreset`. Sem nenhum, 1:1.\n\n" +
          "O componente não tem cor, borda nem raio: o raio, quando houver, vai no `className` de quem usa. O texto alternativo da imagem e o título do vídeo também ficam com quem usa.\n\n" +
          "**Figma:** [página Aspect Ratio](https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=21-535) · [componente Aspect Ratio](https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=28-1540) · [documentação](https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29346-2828)\n\n" +
          "**Artigo:** [0153 Aspect Ratio](https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=c4dcc6df-610c-4c83-a52a-bd9588cc0b58&version=v1)\n\n" +
          "**Base:** [Aspect Ratio — shadcn/ui](https://ui.shadcn.com/docs/components/aspect-ratio)"
      },
    },
  },
  argTypes: {
    ratioPreset: {
      control: "select",
      options: presetOptions,
      description: "Proporção por nome pré-definido.",
    },
    ratio: {
      control: "number",
      description: "Proporção numérica (usado quando ratioPreset não está definido).",
    },
  },
};

export default meta;

type Story = StoryObj<typeof AspectRatio>;

export const Default: Story = {
  args: { ratioPreset: "16:9" },
  render: (args) => (
    <AspectRatio {...args} className="max-w-md">
      <img
        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2"
        alt="Fotografia de exemplo"
        className="size-full object-cover"
      />
    </AspectRatio>
  ),
};

export const Square: Story = {
  args: { ratioPreset: "1:1" },
  render: (args) => (
    <AspectRatio {...args} className="max-w-50">
      <div className="flex size-full items-center justify-center rounded-md bg-muted text-muted-foreground">
        1:1
      </div>
    </AspectRatio>
  ),
};

export const Video: Story = {
  args: { ratioPreset: "16:9" },
  render: (args) => (
    <AspectRatio {...args} className="max-w-lg">
      <iframe
        src="https://www.youtube.com/embed/dQw4w9WgXcQ"
        title="Vídeo de exemplo"
        allowFullScreen
        className="absolute left-0 top-0 size-full rounded-md border-0"
      />
    </AspectRatio>
  ),
};

// O raio vai no className de quem usa, como no exemplo do shadcn: o componente não tem raio próprio.
export const ComRaio: Story = {
  name: "Com raio",
  args: { ratioPreset: "4:3" },
  render: (args) => (
    <AspectRatio {...args} className="max-w-sm rounded-lg">
      <img
        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2"
        alt="Fotografia de exemplo com cantos arredondados"
        className="size-full object-cover"
      />
    </AspectRatio>
  ),
};
