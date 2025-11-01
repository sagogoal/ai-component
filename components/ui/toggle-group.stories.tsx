import type { Meta, StoryObj } from '@storybook/react';
import { Bold, Italic, Underline } from 'lucide-react';
import {
  ToggleGroup,
  ToggleGroupItem,
} from './toggle-group';

const meta: Meta<typeof ToggleGroup> = {
  title: 'UI/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    type: {
      control: 'radio',
      options: ['single', 'multiple'],
      description: 'トグルグループの選択モードを定義します（単一選択、複数選択）。',
      table: {
        defaultValue: { summary: 'single' },
      },
    },
    variant: {
      control: 'select',
      options: ['default', 'outline'],
      description: 'トグルグループの視覚的なスタイルを定義します。',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'トグルグループのサイズを定義します。',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'トグルグループを無効にするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    value: {
      control: 'array',
      description: 'トグルグループの現在の選択値です。',
    },
    onValueChange: {
      action: 'onValueChange',
      description: '選択値が変更されたときに呼び出されるコールバック関数です。',
    },
    className: {
      control: 'text',
      description: 'ToggleGroupコンポーネントに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'トグルグループのコンテンツ（ToggleGroupItemなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Multiple: Story = {
  name: '複数選択',
  args: {
    type: 'multiple',
    variant: 'outline',
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold" aria-label="太字を切り替える">
        <Bold className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="斜体を切り替える">
        <Italic className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="下線を切り替える">
        <Underline className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const Single: Story = {
  name: '単一選択',
  args: {
    type: 'single',
    variant: 'outline',
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="bold" aria-label="太字を切り替える">
        <Bold className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="斜体を切り替える">
        <Italic className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="下線を切り替える">
        <Underline className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};
