import type { Meta, StoryObj } from '@storybook/react';
import { Label } from './label';
import { Switch } from './switch';

const meta: Meta<typeof Switch> = {
  title: 'UI/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'スイッチがオンになっているかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    onCheckedChange: {
      action: 'onCheckedChange',
      description: 'スイッチの状態が変更されたときに呼び出されるコールバック関数です。',
    },
    disabled: {
      control: 'boolean',
      description: 'スイッチを無効にするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    required: {
      control: 'boolean',
      description: 'スイッチが必須入力かどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    name: {
      control: 'text',
      description: 'スイッチの名前です。',
    },
    value: {
      control: 'text',
      description: 'スイッチの値です。',
    },
    className: {
      control: 'text',
      description: 'Switchコンポーネントに適用される追加のCSSクラスです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" {...args} />
      <Label htmlFor="airplane-mode">機内モード</Label>
    </div>
  ),
};

export const Disabled: Story = {
  name: '無効',
  args: {
    disabled: true,
  },
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode-disabled" {...args} />
      <Label htmlFor="airplane-mode-disabled">機内モード</Label>
    </div>
  ),
};
