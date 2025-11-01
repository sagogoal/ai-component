import type { Meta, StoryObj } from '@storybook/react';
import { Bold } from 'lucide-react';
import { Toggle } from './toggle';

const meta: Meta<typeof Toggle> = {
  title: 'UI/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    pressed: {
      control: 'boolean',
      description: 'トグルが押されているかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    onPressedChange: {
      action: 'onPressedChange',
      description: 'トグルの状態が変更されたときに呼び出されるコールバック関数です。',
    },
    variant: {
      control: 'select',
      options: ['default', 'outline'],
      description: 'トグルの視覚的なスタイルを定義します。',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'トグルのサイズを定義します。',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'トグルを無効にするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    'aria-label': {
      control: 'text',
      description: 'アクセシビリティのためのラベルです。',
    },
    className: {
      control: 'text',
      description: 'Toggleコンポーネントに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'トグルのコンテンツ（アイコンなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <Toggle aria-label="太字を切り替える" {...args}>
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};

export const Outline: Story = {
  name: 'アウトライン',
  args: {
    variant: 'outline',
  },
  render: (args) => (
    <Toggle aria-label="太字を切り替える" {...args}>
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};

export const Small: Story = {
  name: '小さい',
  args: {
    size: 'sm',
  },
  render: (args) => (
    <Toggle aria-label="太字を切り替える" {...args}>
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};

export const Large: Story = {
  name: '大きい',
  args: {
    size: 'lg',
  },
  render: (args) => (
    <Toggle aria-label="太字を切り替える" {...args}>
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};

export const Disabled: Story = {
  name: '無効',
  args: {
    disabled: true,
  },
  render: (args) => (
    <Toggle aria-label="太字を切り替える" {...args}>
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};
