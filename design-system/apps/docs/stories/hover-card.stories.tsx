import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@grupoitss/prizm-ui/button";

import { HoverCard } from "@grupoitss/prizm-ui/hover-card";

// Traceability: the Hover Card in [PRIZM] Componentes (panel bound to the same Core tokens as the
// Popover since 15/12/2026) and the CMS article. The token map lives next to the component
// (hover-card.tokens.json) and is checked against the classes in a test.
const FIGMA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29018-12868";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=b95e3249-d816-4bc7-bafc-062d2d997bf9&version=v1";

const meta: Meta<typeof HoverCard> = {
  title: "Primários/HoverCard",
  component: HoverCard,
  tags: ["autodocs", "documentado"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "API preferencial **por props** (sem subcomponentes). Base: [shadcn/ui](https://ui.shadcn.com) + Radix, com tokens PRIZM.\n\n" +
          "Prévia que abre ao passar o mouse ou focar o gatilho. O painel segue o **Popover** `md` (mesmos tokens, 288 px); o conteúdo é só leitura, porque o painel não recebe foco.\n\n" +
          `[Componente no Figma](${FIGMA_URL}) · [Artigo no CMS](${CMS_URL}).\n\n` +
          "**API principal por props (recomendada):** use `trigger` e `content` para definir o disparador e o conteúdo exibido, sem necessidade de subcomponentes.\n\n" +
          "Exemplo: `<HoverCard trigger={<span>@prizm</span>} content={<div>...</div>} />`\n\n" +
          '**Documentação:** <a href="https://ui.shadcn.com/docs/components/hover-card" target="_blank" rel="noopener noreferrer">Hover Card — shadcn/ui</a>',
      },
    },
  },
  argTypes: {
    trigger: { control: false },
    content: { control: false },
  },
};

export default meta;

type Story = StoryObj<typeof HoverCard>;

// 1. Basic / Demo — exemplo principal
export const Demo: Story = {
  render: (args) => (
    <div className="flex h-[80vh] items-center justify-center">
      <HoverCard
        {...args}
        openDelay={10}
        closeDelay={100}
        trigger={<Button variant="link">Passe o mouse aqui</Button>}
        content={
          <div className="flex w-64 flex-col gap-0.5">
            <div className="font-semibold">@nextjs</div>
            <div>O framework React criado e mantido pela Vercel.</div>
            <div className="mt-1 text-xs text-muted-foreground">Desde dezembro de 2021</div>
          </div>
        }
      />
    </div>
  ),
};

// 2. Trigger Delays — controle de openDelay e closeDelay
export const TriggerDelays: Story = {
  render: (args) => (
    <div className="flex h-[80vh] items-center justify-center">
      <HoverCard
        {...args}
        openDelay={100}
        closeDelay={200}
        trigger={<Button variant="outline">Passe o mouse</Button>}
        content={<div>Content</div>}
      />
    </div>
  ),
};

// 3. Positioning — controle de side e align
export const Positioning: Story = {
  render: (args) => (
    <div className="flex h-[80vh] items-center justify-center">
      <HoverCard
        {...args}
        side="top"
        align="start"
        trigger={<Button variant="outline">Passe o mouse (top / start)</Button>}
        content={<div>Content</div>}
      />
    </div>
  ),
};

// 4. Sides — mesma demo do shadcn, mas via prop `side`
const HOVER_CARD_SIDES = ["left", "top", "bottom", "right"] as const;

export const Sides: Story = {
  render: (args) => (
    <div className="flex h-[80vh] items-center flex-wrap justify-center gap-2">
      {HOVER_CARD_SIDES.map((side) => (
        <HoverCard
          key={side}
          {...args}
          openDelay={100}
          closeDelay={100}
          side={side}
          trigger={
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          }
          content={
            <div className="flex flex-col gap-1">
              <h4 className="font-medium">Hover Card</h4>
              <p>Este painel abre do lado {side} do gatilho.</p>
            </div>
          }
        />
      ))}
    </div>
  ),
};
