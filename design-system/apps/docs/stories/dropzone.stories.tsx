import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Dropzone, type DropzoneRejectionReason } from "@grupoitss/prizm-ui/dropzone";

const FIGMA_COMPONENT = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29143-2381";
const FIGMA_DOC = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29151-2314";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=924b0cbe-5378-4256-8794-ee68944d89e6&version=v1";

const meta: Meta<typeof Dropzone> = {
  title: "Primários/Dropzone",
  component: Dropzone,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          "API preferencial **por props** (sem subcomponentes). Base: [shadcn/ui](https://ui.shadcn.com) + Radix, com tokens PRIZM.\n\n" +
          `[Componente no Figma](${FIGMA_COMPONENT}) · [Documentação no Figma](${FIGMA_DOC}) · [Artigo no CMS](${CMS_URL})\n\n` +
          "Componente de upload de arquivos (drag-and-drop + clique) do design system PRIZM. Filtra por tipo (`accept`) e tamanho (`maxSize`). Dois tamanhos: `default`, com o ícone em cima, e `sm`, uma faixa baixa para formulários e janelas. Os dois ocupam a largura do contêiner.\n",
      },
    },
  },
  args: {
    accept: [".pdf", ".png", ".jpg"],
  },
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm"],
      description: "Tamanho da área. Em `sm`, o ícone fica à esquerda e a descrição, dentro.",
    },
    maxSize: {
      control: "number",
      description: "Tamanho máximo de cada arquivo, em bytes.",
    },
    loading: {
      control: "boolean",
      description: "Envio em andamento: mostra o Spinner e bloqueia a área.",
    },
    invalid: {
      control: "boolean",
      description: "Estado de erro. Passe a mensagem em `description`.",
    },
    accept: {
      control: "text",
      description:
        "Tipos/ extensões permitidas (CSV ou array). Também aplicado no atributo `accept` do input.",
    },
    multiple: {
      control: "boolean",
      description:
        "Permite vários arquivos. Sem ele, só o primeiro aceito é entregue, e os outros vão para `onInvalidFiles`.",
    },
    disabled: {
      control: "boolean",
      description: "Desabilita interações de clique e drag-and-drop.",
    },
    label: {
      control: "text",
      description: "Texto principal dentro da área clicável.",
    },
    secondaryLabel: {
      control: "text",
      description: "Texto secundário ao lado do texto principal.",
    },
    description: {
      control: "text",
      description:
        "Texto de ajuda ou de erro: abaixo da área ou, em `sm`, dentro dela. Sem ele, nada aparece.",
    },
    onFileSelect: {
      action: "fileSelected",
      description: "Chamado com o primeiro arquivo aceito (uso simples).",
    },
    onFilesChange: {
      action: "filesChanged",
      description: "Chamado com todos os arquivos aceitos.",
    },
    onInvalidFiles: {
      action: "invalidFiles",
      description:
        "Chamado com os arquivos recusados e o motivo de cada um: `type`, `size` ou `count`.",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Dropzone>;

export const Default: Story = {
  render: function Render(args) {
    const [lastFileName, setLastFileName] = useState<string | null>(null);

    return (
      <div className="flex flex-col items-start gap-2">
        <Dropzone
          {...args}
          onFileSelect={(file) => {
            setLastFileName(file.name);
            args.onFileSelect?.(file);
          }}
        />
        {lastFileName && (
          <p className="text-xs text-muted-foreground">
            Último arquivo selecionado: <strong>{lastFileName}</strong>
          </p>
        )}
      </div>
    );
  },
  args: {
    accept: [".pdf", ".png", ".jpg"],
  },
};

export const WithCustomDescription: Story = {
  args: {
    accept: ["image/*"],
    description: "Envie imagens no formato PNG ou JPG com até 5 MB.",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    description: "Este campo está desabilitado para upload.",
  },
};

export const LoadingState: Story = {
  args: {
    loading: true,
    description: "Simulação de upload em andamento — ícone de upload substituído por Spinner.",
  },
};

export const InvalidState: Story = {
  args: {
    invalid: true,
    description: "O arquivo precisa ser um PDF.",
  },
};

export const TamanhoSm: Story = {
  name: "Tamanho · sm",
  parameters: {
    docs: {
      description: {
        story:
          "Faixa baixa para formulários e janelas, onde a área grande ocupa espaço demais. A descrição e a mensagem de erro ficam dentro da área.",
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <Dropzone size="sm" accept=".csv" description="Um arquivo por vez, no formato CSV" />
      <Dropzone size="sm" accept=".csv" invalid description="O arquivo precisa ser um CSV." />
      <Dropzone size="sm" loading description="Enviando o arquivo…" />
      <Dropzone size="sm" disabled description="O envio está desabilitado." />
    </div>
  ),
};

const MOTIVOS: Record<DropzoneRejectionReason, string> = {
  type: "não é um PDF",
  size: "passa de 1 MB",
  count: "ficou de fora: envie um arquivo por vez",
};

export const LimiteDeTamanho: Story = {
  name: "Limite de tamanho",
  parameters: {
    docs: {
      description: {
        story:
          "`maxSize` recebe o limite em bytes. `onInvalidFiles` traz o motivo de cada arquivo recusado, para montar a mensagem.",
      },
    },
  },
  render: function Render() {
    const [erro, setErro] = useState<string>();
    const [arquivo, setArquivo] = useState<string>();
    return (
      <Dropzone
        size="sm"
        accept=".pdf"
        maxSize={1024 * 1024}
        invalid={Boolean(erro)}
        description={erro ?? arquivo ?? "PDF de até 1 MB"}
        onFileSelect={(file) => {
          setErro(undefined);
          setArquivo(`Escolhido: ${file.name}`);
        }}
        onInvalidFiles={(_, recusados) => {
          setErro(recusados.map((r) => `${r.file.name} ${MOTIVOS[r.reason]}`).join("; "));
        }}
      />
    );
  },
};
