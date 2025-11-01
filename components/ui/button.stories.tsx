import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'ボタンの視覚的なスタイルを定義します。',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon'],
      description: 'ボタンのサイズを定義します。',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    asChild: {
      control: { type: 'boolean' },
      description: '子コンポーネントとしてボタンをレンダリングし、そのPropsを継承します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      control: 'text',
      description: 'ボタンのコンテンツ（テキスト、アイコンなど）です。',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default',
    size: 'default',
    children: 'ボタン',
  },
};

export const Secondary: Story = {
  args: {
    ...Default.args,
    variant: 'secondary',
    children: 'セカンダリボタン',
  },
};

export const Destructive: Story = {
  args: {
    ...Default.args,
    variant: 'destructive',
    children: '削除ボタン',
  },
};

export const Outline: Story = {
  args: {
    ...Default.args,
    variant: 'outline',
    children: 'アウトラインボタン',
  },
};

export const Ghost: Story = {
  args: {
    ...Default.args,
    variant: 'ghost',
    children: 'ゴーストボタン',
  },
};

export const Link: Story = {
  args: {
    ...Default.args,
    variant: 'link',
    children: 'リンクボタン',
  },
};

export const Small: Story = {
  args: {
    ...Default.args,
    size: 'sm',
    children: '小さいボタン',
  },
};

export const Large: Story = {
  args: {
    ...Default.args,
    size: 'lg',
    children: '大きいボタン',
  },
};

export const Icon: Story = {
  args: {
    ...Default.args,
    size: 'icon',
    children: '🚀',
  },
};
