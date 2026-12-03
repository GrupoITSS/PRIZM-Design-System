import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanels,
} from "@grupoitss/prizm-ui/resizable";

// Traceability: component sets in [PRIZM] Componentes, documentation frame and
// CMS article. The token map lives next to the component (resizable.tokens.json)
// and is checked against the classes in a test.
const FIGMA_URL =
  "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=28524-2395";
const FIGMA_HANDLE_URL =
  "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=18449-210";
const FIGMA_DOC_URL =
  "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=28525-2948";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=ed6865a5-fa46-4188-bf55-1fa072262218&version=v1";

const meta: Meta<typeof ResizablePanels> = {
  title: "Primários/ResizablePanels",
  component: ResizablePanels,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          "Grupo de painéis redimensionáveis, baseado em `react-resizable-panels` 4. Base: [shadcn/ui](https://ui.shadcn.com) + Radix, com tokens PRIZM.\n\n" +
          "**Por props:** `panels` descreve os painéis (`id`, `content`, `defaultSize`, `minSize`, `maxSize`, `className`); as alças entram sozinhas entre eles.\n\n" +
          "**Por children:** para conteúdo grande e com estado, componha com `ResizablePanel` e `ResizableHandle` (story *Barra lateral e conteúdo*).\n\n" +
          '**Tamanhos:** número é porcentagem (`defaultSize={25}` é 25%). String com unidade passa direto (`minSize="240px"`). Na `react-resizable-panels` 4, número solto seria pixel; o Prizm converte.\n\n' +
          "**Tamanho salvo:** `autoSaveId` salva o tamanho (por padrão em `localStorage`, ou no `storage` que você passar) e o restaura na próxima visita. Os painéis precisam de `id` fixo.\n\n" +
          "**Área de arraste:** a linha da alça tem 1px, mas a biblioteca amplia a área que aceita o arraste: 10px para mouse e 24px para toque (a biblioteca usa 20; o Prizm sobe para cumprir a WCAG 2.5.8), centrada na linha. `resizeTargetMinimumSize={{ fine, coarse }}` ajusta os dois valores.\n\n" +
          "**Teclado:** a alça é focável. Setas redimensionam, Home e End levam o painel ao mínimo e ao máximo, e Enter colapsa um painel colapsável.\n\n" +
          `[Componente no Figma](${FIGMA_URL}) · [Alça no Figma](${FIGMA_HANDLE_URL}) · [Documentação no Figma](${FIGMA_DOC_URL}) · [Artigo no CMS](${CMS_URL}).\n\n` +
          '**Documentação:** <a href="https://ui.shadcn.com/docs/components/resizable" target="_blank" rel="noopener noreferrer">Resizable — shadcn/ui</a>',
      },
    },
  },
  args: {
    direction: "horizontal",
    withHandle: true,
  },
  argTypes: {
    direction: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
    withHandle: {
      control: "boolean",
    },
    autoSaveId: {
      control: "text",
      description:
        "Salva o tamanho dos painéis sob esta chave e o restaura na próxima visita. Os painéis precisam de `id` fixo.",
    },
    storage: {
      control: false,
      description:
        "Onde `autoSaveId` salva. Padrão: `localStorage`. Aceita `sessionStorage` ou qualquer objeto com `getItem` e `setItem`.",
    },
    defaultLayout: {
      control: false,
      description:
        "Tamanhos iniciais por id de painel, em porcentagem. Com `autoSaveId`, o valor salvo tem prioridade.",
    },
    onLayoutChanged: {
      control: false,
      description: "Chamado quando o redimensionamento termina.",
    },
    panels: { control: false },
    children: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof ResizablePanels>;

// 1. Demo básico — dois painéis com conteúdo simples
export const Demo: Story = {
  render: (args) => (
    <div className="h-64 w-full border bg-muted/40">
      <ResizablePanels
        {...args}
        panels={[
          {
            id: "left",
            defaultSize: 30,
            minSize: 15,
            content: (
              <div className="flex h-full items-center justify-center bg-muted text-xs text-muted-foreground">
                Left panel
              </div>
            ),
          },
          {
            id: "right",
            defaultSize: 70,
            minSize: 40,
            content: (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                Right panel
              </div>
            ),
          },
        ]}
      />
    </div>
  ),
};

// 2. Vertical — pilha de painéis
export const Vertical: Story = {
  render: (args) => (
    <div className="h-64 w-full border bg-muted/40">
      <ResizablePanels
        {...args}
        direction="vertical"
        panels={[
          {
            id: "top",
            defaultSize: 40,
            minSize: 20,
            content: (
              <div className="flex h-full items-center justify-center bg-muted text-xs text-muted-foreground">
                Top panel
              </div>
            ),
          },
          {
            id: "bottom",
            defaultSize: 60,
            minSize: 30,
            content: (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                Bottom panel
              </div>
            ),
          },
        ]}
      />
    </div>
  ),
};

// 3. Três painéis — layout mais complexo
export const ThreePanels: Story = {
  args: {
    direction: "vertical",
  },

  render: (args) => (
    <div className="h-64 w-full border bg-muted/40">
      <ResizablePanels
        {...args}
        panels={[
          {
            id: "nav",
            defaultSize: 20,
            minSize: 10,
            content: (
              <div className="flex h-full items-center justify-center bg-muted text-xs text-muted-foreground">
                Navigation
              </div>
            ),
          },
          {
            id: "content",
            defaultSize: 55,
            minSize: 40,
            content: (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                Content
              </div>
            ),
          },
          {
            id: "details",
            defaultSize: 25,
            minSize: 15,
            content: (
              <div className="flex h-full items-center justify-center bg-muted text-xs text-muted-foreground">
                Details
              </div>
            ),
          },
        ]}
      />
    </div>
  ),
};

// 4. Barra lateral e conteúdo — o caso do CMS: composição por children, tamanhos por painel e tamanho salvo
export const BarraLateralEConteudo: Story = {
  name: "Barra lateral e conteúdo",
  render: (args) => (
    <div className="h-64 w-full border bg-muted/40">
      <ResizablePanels
        {...args}
        direction="horizontal"
        autoSaveId="story-barra-lateral"
      >
        <ResizablePanel
          id="sidebar"
          defaultSize={25}
          minSize={15}
          maxSize={50}
          className="flex flex-col"
        >
          <div className="flex h-full items-center justify-center bg-muted text-xs text-muted-foreground">
            Pastas (25%, de 15% a 50%)
          </div>
        </ResizablePanel>
        <ResizableHandle aria-label="Redimensionar a barra lateral" />
        <ResizablePanel id="content" defaultSize={75} minSize={30}>
          <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
            Conteúdo (75%, mínimo 30%)
          </div>
        </ResizablePanel>
      </ResizablePanels>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Composição por `children`, com `autoSaveId`: arraste a alça, recarregue a página e o tamanho volta. O tamanho fica em `localStorage` na chave `react-resizable-panels:story-barra-lateral`. Use uma chave por contexto, como `kb-resizable-<workspace>`.",
      },
    },
  },
};

// 5. Sem grip — só a linha
export const SemGrip: Story = {
  name: "Sem grip",
  args: { withHandle: false },
  render: (args) => (
    <div className="h-64 w-full border bg-muted/40">
      <ResizablePanels
        {...args}
        panels={[
          {
            id: "a",
            defaultSize: 50,
            content: (
              <div className="flex h-full items-center justify-center bg-muted text-xs text-muted-foreground">
                A
              </div>
            ),
          },
          {
            id: "b",
            defaultSize: 50,
            content: (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                B
              </div>
            ),
          },
        ]}
      />
    </div>
  ),
};

// 6. Tamanhos em pixel — string com unidade
export const TamanhosEmPixel: Story = {
  name: "Tamanhos em pixel",
  render: (args) => (
    <div className="h-64 w-full border bg-muted/40">
      <ResizablePanels {...args} direction="horizontal">
        <ResizablePanel
          id="menu"
          defaultSize="240px"
          minSize="160px"
          maxSize="360px"
        >
          <div className="flex h-full items-center justify-center bg-muted text-xs text-muted-foreground">
            240px (de 160px a 360px)
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel id="resto" minSize={30}>
          <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
            O resto
          </div>
        </ResizablePanel>
      </ResizablePanels>
    </div>
  ),
};
