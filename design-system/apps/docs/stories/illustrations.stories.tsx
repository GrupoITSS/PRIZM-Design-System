import type { Meta, StoryObj } from "@storybook/react-vite";
import * as illustrations from "@grupoitss/prizm-ui/illustrations";
import { Empty } from "@grupoitss/prizm-ui/empty";

const all = Object.entries(illustrations).filter(([name]) => name.endsWith("Illustration"));

const meta: Meta = {
  title: "Primários/Illustrations",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Ilustrações Sandy (VectorJuice), as mesmas do `Empty / Media` do Figma (conjunto `illustration_sandy_vectorjuice`). " +
          "200 × 200 por padrão e decorativas (`aria-hidden`); com `aria-label`, `title` ou `role` passam a ser lidas. " +
          "Uso principal: `<Empty mediaVariant=\"illustration\" icon={<CooperationIllustration />} />`.",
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
