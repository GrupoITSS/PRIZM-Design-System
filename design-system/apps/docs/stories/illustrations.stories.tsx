import type { Meta, StoryObj } from "@storybook/react-vite";
import * as illustrations from "@grupoitss/prizm-ui/illustrations";
import { Empty } from "@grupoitss/prizm-ui/empty";

// Traceability: the illustration set in [PRIZM] Componentes, its documentation (it lives in the
// Empty frame, where the illustrations are used) and the Empty article in the CMS.
const FIGMA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=26531-4505";
const FIGMA_DOC_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=28890-15895";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=18074c86-a32b-40df-9974-b1dc0357a22f&version=v1";

const all = Object.entries(illustrations).filter(([name]) => name.endsWith("Illustration"));

const meta: Meta = {
  title: "Primários/Illustrations",
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          "Ilustrações Sandy (VectorJuice), as mesmas do `Empty / Media` do Figma (conjunto `illustration_sandy_vectorjuice`). " +
          "200 × 200 por padrão e decorativas (`aria-hidden`); com `aria-label`, `title` ou `role` passam a ser lidas. " +
          "Uso principal: `<Empty mediaVariant=\"illustration\" icon={<CooperationIllustration />} />`.\n\n" +
          `[Componente no Figma](${FIGMA_URL}) · [Documentação no Figma (Empty)](${FIGMA_DOC_URL}) · [Artigo do Empty no CMS](${CMS_URL}).`,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

/** As 9 ilustrações, com o nome do componente. */
export const Todas: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
      {all.map(([name, Illustration]) => (
        <figure key={name} className="flex flex-col items-center gap-2">
          <Illustration />
          <figcaption className="text-muted-foreground text-xs">{name}</figcaption>
        </figure>
      ))}
    </div>
  ),
};

/** Dentro do Empty: `mediaVariant="illustration"`. */
export const NoEmpty: Story = {
  render: () => (
    <Empty
      mediaVariant="illustration"
      icon={<illustrations.CooperationIllustration />}
      title="Nenhum projeto ainda"
      description="Crie o primeiro projeto para começar."
    />
  ),
};
