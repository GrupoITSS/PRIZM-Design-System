import { Button } from "@grupoitss/prizm-ui/button";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@grupoitss/prizm-ui/alert-dialog";
import { LogOut, Trash2 } from "@grupoitss/prizm-ui/icons";
import * as React from "react";

// Traceability: the component set in [PRIZM] Componentes, the documentation frame and the
// CMS article. The token map lives next to the component (alert-dialog.tokens.json) and is
// checked against the classes in a test.
const FIGMA_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=83-122";
const FIGMA_DOC_URL = "https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=25767-2011";
const CMS_URL =
  "https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=fe5ac0c3-f27b-47a2-9ba9-a6de1ee0fae1&version=v1";

const meta: Meta<typeof AlertDialog> = {
  title: "Primários/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs", "documentado"],
  parameters: {
    docs: {
      description: {
        component:
          "API preferencial **por props** (sem subcomponentes). Base: [shadcn/ui](https://ui.shadcn.com) + Radix, com tokens PRIZM.\n\n" +
          'Alert Dialog do design system PRIZM: confirma uma ação que não se desfaz. Uso recomendado: `<AlertDialog trigger={} title={} description={} icon={} actionText={} onAction={} onCancel={} />`. Com `trigger`, `title` é obrigatório. Para uma ação destrutiva, use `actionVariant="destructive"`. Se `onAction` devolver uma Promise, a ação fica em loading (`actionLoadingText`), Cancelar e Esc ficam bloqueados e o modal só fecha quando ela resolve; se rejeitar, fica aberto.\n\nLargura fixa de 512px (`max-width/lg`). Para explicação longa, formulário ou conteúdo, use o **Dialog** com `size`.\n\n' +
          'Não fecha clicando fora: só por Cancelar, pela ação ou pelo Esc (que também chama `onCancel`). Ao abrir, o foco vai para Cancelar.\n\n**Documentação:** <a href="https://ui.shadcn.com/docs/components/radix/alert-dialog" target="_blank" rel="noopener noreferrer">Alert Dialog — shadcn/ui (Radix)</a>' +
          `\n\n[Componente no Figma](${FIGMA_URL}) · [Documentação no Figma](${FIGMA_DOC_URL}) · [Artigo no CMS](${CMS_URL}).`,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof AlertDialog>;

export const Default: Story = {
  render: () => (
    <AlertDialog
      trigger={<Button variant="outline">Abrir</Button>}
      title="Tem certeza?"
      description="Esta ação não pode ser desfeita. O item será excluído."
      actionText="Continuar"
      onAction={() => console.log("Continuou")}
      onCancel={() => console.log("Cancelou")}
    />
  ),
};

export const Primary: Story = {
  render: () => (
    <AlertDialog
      trigger={<Button variant="default">Publicar</Button>}
      title="Publicar alterações?"
      description="A nova versão fica visível para todos."
      actionText="Publicar"
      onAction={() => console.log("Publicou")}
      onCancel={() => console.log("Cancelou")}
    />
  ),
};

/** Media = Icon no Figma: mídia acima do título no celular e à esquerda a partir de 640px. */
export const ComIcone: Story = {
  name: "Com ícone",
  render: () => (
    <AlertDialog
      trigger={<Button variant="outline">Sair</Button>}
      icon={<LogOut />}
      title="Sair da conta?"
      description="As alterações não salvas serão perdidas."
      actionText="Sair"
    />
  ),
};

/**
 * Action Variant = Destructive no Figma: ação destrutiva e mídia em `color/destructive-weak`,
 * com o ícone em `color/destructive`. O foco ao abrir continua em Cancelar.
 */
export const Destrutivo: Story = {
  render: () => (
    <AlertDialog
      trigger={<Button variant="destructive">Excluir projeto</Button>}
      icon={<Trash2 />}
      title="Excluir projeto?"
      description="Esta ação não pode ser desfeita. O projeto e os arquivos serão removidos."
      actionText="Excluir projeto"
      actionVariant="destructive"
    />
  ),
};

/**
 * Loading = true no Figma. `onAction` devolve uma Promise: a ação mostra o loading com
 * `actionLoadingText`, Cancelar e Esc ficam bloqueados e o modal fecha quando ela resolve.
 */
export const AcaoAssincrona: Story = {
  name: "Ação assíncrona",
  render: () => (
    <AlertDialog
      trigger={<Button variant="destructive">Excluir projeto</Button>}
      icon={<Trash2 />}
      title="Excluir projeto?"
      description="Esta ação não pode ser desfeita. O projeto e os arquivos serão removidos."
      actionText="Excluir projeto"
      actionLoadingText="Excluindo…"
      actionVariant="destructive"
      onAction={() => new Promise((resolve) => setTimeout(resolve, 1500))}
    />
  ),
};

/**
 * Se a Promise rejeitar, o modal fica aberto e a ação sai do loading, para tentar de novo.
 * O erro é tratado dentro de `onAction` (aqui, uma mensagem no console).
 */
export const AcaoAssincronaComErro: Story = {
  name: "Ação assíncrona com erro",
  render: function AcaoComErroStory() {
    const [erro, setErro] = React.useState<string | null>(null);
    return (
      <div className="flex flex-col items-start gap-2">
        <AlertDialog
          trigger={<Button variant="destructive">Excluir projeto</Button>}
          title="Excluir projeto?"
          description={erro ?? "Esta ação não pode ser desfeita."}
          actionText="Tentar excluir"
          actionLoadingText="Excluindo…"
          actionVariant="destructive"
          onAction={async () => {
            setErro(null);
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setErro("Não foi possível excluir. Tente de novo.");
            throw new Error("falhou");
          }}
        />
      </div>
    );
  },
};

/**
 * Composição: o mesmo comportamento da ação assíncrona montado à mão, com `<Button loading>`
 * dentro de `AlertDialogAction` e `open` controlado. Use quando precisar de algo que as props
 * não cobrem; para o caso comum, prefira `onAction` com Promise.
 */
export const AcaoDemorada: Story = {
  name: "Ação que demora (composição)",
  render: function AcaoDemoradaStory() {
    const [open, setOpen] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    return (
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">Excluir projeto</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia variant="destructive">
              <Trash2 />
            </AlertDialogMedia>
            <AlertDialogTitle>Excluir projeto?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. O projeto e os arquivos serão removidos.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel asChild>
              <Button variant="outline">Cancelar</Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button
                variant="destructive"
                loading={loading}
                onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                  event.preventDefault();
                  setLoading(true);
                  setTimeout(() => {
                    setLoading(false);
                    setOpen(false);
                  }, 1500);
                }}
              >
                {loading ? "Excluindo…" : "Excluir projeto"}
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  },
};
