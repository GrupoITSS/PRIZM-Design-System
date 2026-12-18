import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  File as FileIcon,
  Folder as FolderIcon,
  CircleQuestionMark as HelpCircleIcon,
  Save as SaveIcon,
  Settings as SettingsIcon,
  Trash2 as TrashIcon,
} from "@grupoitss/prizm-ui/icons";

import { Menubar } from "@grupoitss/prizm-ui/menubar";

const meta: Meta<typeof Menubar> = {
  title: "Primários/Menubar",
  component: Menubar,
  tags: ["autodocs", "documentado"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Barra de menus de aplicativo (Arquivo, Editar, Exibir…), sobre o Radix Menubar, com API por props (`menus`).\n\n" +
          "Desde 18/12/2026 a lista de cada menu segue o **Dropdown Menu**: mesmas classes de item, rótulo, separador, submenu e item destrutivo (`variant: \"destructive\"`). A barra e o gatilho da barra são próprios do Menubar; o gatilho destaca em `accent` no foco porque faz parte da navegação por setas da barra.\n\n" +
          "**Figma:** [página Menubar](https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=210-2486) · [componente Menubar](https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=216-1522) · [documentação](https://www.figma.com/design/7NPb3iuxjitMdpudp4yHTl?node-id=29244-5925)\n\n" +
          "**Artigo:** [0150 Menubar](https://sgq.pas.app.br/cms/prizm_design_system/articles?articleId=40deffd2-7e0a-40d9-8b8f-17566b9b929f&version=v1)\n\n" +
          "**Base:** [Menubar — shadcn/ui](https://ui.shadcn.com/docs/components/menubar)",
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Menubar>;

// 1. Demo principal — equivalente ao MenubarDemo
export const Demo: Story = {
  args: {
    className: "w-72",
    menus: [
      {
        label: "File",
        items: [
          { label: "New Tab", shortcut: "⌘T" },
          { label: "New Window", shortcut: "⌘N" },
          { label: "New Incognito Window", disabled: true },
          { type: "separator" },
          {
            type: "submenu",
            label: "Share",
            items: [{ label: "Email link" }, { label: "Messages" }, { label: "Notes" }],
          },
          { type: "separator" },
          { label: "Print...", shortcut: "⌘P" },
        ],
      },
      {
        label: "Edit",
        items: [
          { label: "Undo", shortcut: "⌘Z" },
          { label: "Redo", shortcut: "⇧⌘Z" },
          { type: "separator" },
          {
            type: "submenu",
            label: "Find",
            items: [
              { label: "Search the web" },
              { type: "separator" },
              { label: "Find..." },
              { label: "Find Next" },
              { label: "Find Previous" },
            ],
          },
          { type: "separator" },
          { label: "Cut" },
          { label: "Copy" },
          { label: "Paste" },
        ],
      },
      {
        label: "View",
        contentClassName: "w-44",
        items: [
          { type: "checkbox", label: "Bookmarks Bar" },
          { type: "checkbox", label: "Full URLs", checked: true },
          { type: "separator" },
          {
            label: "Reload",
            inset: true,
            shortcut: "⌘R",
          },
          {
            label: "Force Reload",
            inset: true,
            disabled: true,
            shortcut: "⇧⌘R",
          },
          { type: "separator" },
          { label: "Toggle Fullscreen", inset: true },
          { type: "separator" },
          { label: "Hide Sidebar", inset: true },
        ],
      },
      {
        label: "Profiles",
        items: [
          {
            type: "radio-group",
            value: "benoit",
            items: [
              { value: "andy", label: "Andy" },
              { value: "benoit", label: "Benoit" },
              { value: "luis", label: "Luis" },
            ],
          },
          { type: "separator" },
          { label: "Edit...", inset: true },
          { type: "separator" },
          { label: "Add Profile...", inset: true },
        ],
      },
    ],
  },
};

// 2. Checkbox — equivalente ao MenubarCheckbox
export const CheckboxMenus: Story = {
  args: {
    className: "w-72",
    menus: [
      {
        label: "View",
        contentClassName: "w-64",
        items: [
          {
            type: "checkbox",
            label: "Always Show Bookmarks Bar",
          },
          {
            type: "checkbox",
            label: "Always Show Full URLs",
            checked: true,
          },
          { type: "separator" },
          {
            label: "Reload",
            inset: true,
            shortcut: "⌘R",
          },
          {
            label: "Force Reload",
            inset: true,
            disabled: true,
            shortcut: "⇧⌘R",
          },
        ],
      },
      {
        label: "Format",
        items: [
          {
            type: "checkbox",
            label: "Strikethrough",
            checked: true,
          },
          { type: "checkbox", label: "Code" },
          { type: "checkbox", label: "Superscript" },
        ],
      },
    ],
  },
};

// 3. Radio — equivalente ao MenubarRadio (estático, valor controlado externamente)
export const RadioGroups: Story = {
  args: {
    className: "w-72",
    menus: [
      {
        label: "Profiles",
        items: [
          {
            type: "radio-group",
            value: "benoit",
            items: [
              { value: "andy", label: "Andy" },
              { value: "benoit", label: "Benoit" },
              { value: "luis", label: "Luis" },
            ],
          },
          { type: "separator" },
          { label: "Edit...", inset: true },
          { label: "Add Profile...", inset: true },
        ],
      },
      {
        label: "Theme",
        items: [
          {
            type: "radio-group",
            value: "system",
            items: [
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
              { value: "system", label: "System" },
            ],
          },
        ],
      },
    ],
  },
};

// 4. Submenu — equivalente ao MenubarSubmenu
export const Submenus: Story = {
  args: {
    className: "w-72",
    menus: [
      {
        label: "File",
        items: [
          {
            type: "submenu",
            label: "Share",
            items: [{ label: "Email link" }, { label: "Messages" }, { label: "Notes" }],
          },
          { type: "separator" },
          { label: "Print...", shortcut: "⌘P" },
        ],
      },
      {
        label: "Edit",
        items: [
          { label: "Undo", shortcut: "⌘Z" },
          { label: "Redo", shortcut: "⇧⌘Z" },
          { type: "separator" },
          {
            type: "submenu",
            label: "Find",
            items: [{ label: "Find..." }, { label: "Find Next" }, { label: "Find Previous" }],
          },
          { type: "separator" },
          { label: "Cut" },
          { label: "Copy" },
          { label: "Paste" },
        ],
      },
    ],
  },
};

// 5. Com ícones — equivalente ao MenubarIcons
export const WithIcons: Story = {
  args: {
    className: "w-72",
    menus: [
      {
        label: "File",
        items: [
          {
            label: "New File",
            icon: <FileIcon />,
            shortcut: "⌘N",
          },
          {
            label: "Open Folder",
            icon: <FolderIcon />,
          },
          { type: "separator" },
          {
            label: "Save",
            icon: <SaveIcon />,
            shortcut: "⌘S",
          },
        ],
      },
      {
        label: "More",
        items: [
          {
            label: "Settings",
            icon: <SettingsIcon />,
          },
          {
            label: "Help",
            icon: <HelpCircleIcon />,
          },
          { type: "separator" },
          {
            label: "Delete",
            icon: <TrashIcon />,
            className: "text-destructive",
          },
        ],
      },
    ],
  },
};

// Item destrutivo: mesma regra do Dropdown Menu (texto e ícone em destructive, destaque em accent).
export const Destrutivo: Story = {
  args: {
    className: "w-72",
    menus: [
      {
        label: "Arquivo",
        items: [
          { label: "Novo", shortcut: "⌘N" },
          { label: "Salvar", shortcut: "⌘S" },
          { type: "separator" },
          { label: "Excluir arquivo", variant: "destructive" },
        ],
      },
    ],
  },
};
