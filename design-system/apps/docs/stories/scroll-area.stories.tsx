import { Separator } from "@grupoitss/prizm-ui/separator";
import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { ScrollArea } from "@grupoitss/prizm-ui/scroll-area";

const FIGMA_COMPONENT = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29320-2597";
const FIGMA_DOC = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29323-2701";
const CMS_ARTICLE =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=ed198c55-4c75-45cf-a207-f1db46c75e1f&version=v1";

const meta: Meta<typeof ScrollArea> = {
  title: "Primários/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          `[Componente no Figma](${FIGMA_COMPONENT}) · [Documentação no Figma](${FIGMA_DOC}) · [Artigo no CMS](${CMS_ARTICLE})\n\n` +
          "Área com rolagem vertical, horizontal ou nos dois sentidos, com barra desenhada pelos tokens. Base: [shadcn/ui](https://ui.shadcn.com) + Radix.\n\n" +
          'API **100% baseada em props**, sem subcomponentes públicos. A composição (Viewport, Scrollbar, Thumb) fica encapsulada.\n\nLista vertical:\n\n```tsx\n<ScrollArea className="h-72 w-48 rounded-md border">\n  <div data-slot="scroll-area-content" className="p-4">\n    {/* conteúdo rolável aqui */}\n  </div>\n</ScrollArea>\n```\n\nRolagem horizontal:\n\n```tsx\n<ScrollArea horizontal className="w-96 rounded-md border whitespace-nowrap">\n  <div\n    data-slot="scroll-area-content"\n    className="flex w-max space-x-4 p-4"\n  >\n    {/* itens horizontais */}\n  </div>\n</ScrollArea>\n```\n\n**Nome da região:** a viewport recebe foco por teclado e rola com as setas. Passe `aria-label` ou `aria-labelledby` para nomeá-la; o nome vai para a viewport, com `role="region"`.\n\n**Documentação de referência (Radix/shadcn):** <a href="https://ui.shadcn.com/docs/components/radix/scroll-area" target="_blank" rel="noopener noreferrer">ScrollArea — shadcn/ui (Radix)</a>',
      },
    },
  },
  args: {
    horizontal: false,
    hideScrollbars: false,
  },
};

export default meta;
type Story = StoryObj<typeof ScrollArea>;

const tags = Array.from({ length: 50 }).map((_, i, a) => `v1.2.0-beta.${a.length - i}`);

export const VerticalList: Story = {
  name: "Lista vertical",
  render: (args) => (
    <ScrollArea {...args} aria-label="Versões publicadas" className="h-72 w-48 rounded-md border">
      <div data-slot="scroll-area-content" className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Versões</h4>
        {tags.map((tag) => (
          <React.Fragment key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </React.Fragment>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const SimpleContent: Story = {
  name: "Conteúdo simples",
  render: (args) => (
    <ScrollArea {...args} aria-label="Conteúdo simples" className="h-[200px] w-[350px] rounded-md border p-4">
      <div data-slot="scroll-area-content">Seu conteúdo rolável entra aqui.</div>
    </ScrollArea>
  ),
};

export interface Artwork {
  artist: string;
  art: string;
}

const works: Artwork[] = [
  {
    artist: "Ornella Binni",
    art: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80",
  },
  {
    artist: "Tom Byrom",
    art: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80",
  },
  {
    artist: "Vladimir Malyavko",
    art: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80",
  },
];

export const HorizontalGallery: Story = {
  name: "Galeria horizontal",
  render: (args) => (
    <ScrollArea
      {...args}
      horizontal
      aria-label="Galeria de fotos"
      className="w-96 rounded-md border whitespace-nowrap"
    >
      <div data-slot="scroll-area-content" className="flex w-max space-x-4 p-4">
        {works.map((artwork) => (
          <figure key={artwork.artist} className="shrink-0">
            <div className="overflow-hidden rounded-md">
              <img
                src={artwork.art}
                alt={`Foto de ${artwork.artist}`}
                className="aspect-3/4 h-fit w-fit object-cover"
                width={300}
                height={400}
              />
            </div>
            <figcaption className="pt-2 text-xs text-muted-foreground">
              Foto de <span className="font-semibold text-foreground">{artwork.artist}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const ComConteudoFocavel: Story = {
  name: "Com conteúdo focável",
  parameters: {
    docs: {
      description: {
        story:
          "Links dentro da área. O Tab passa pela viewport e depois por cada link; ao focar um link fora da parte visível, o navegador rola até ele.",
      },
    },
  },
  render: (args) => (
    <ScrollArea {...args} aria-label="Versões com link" className="h-48 w-64 rounded-md border">
      <div data-slot="scroll-area-content" className="p-4">
        {tags.slice(0, 20).map((tag) => (
          <div key={tag} className="py-1 text-sm">
            <a href={`#${tag}`} className="underline underline-offset-2">
              {tag}
            </a>
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};
