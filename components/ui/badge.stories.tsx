import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './badge';

const meta: Meta<typeof Badge> = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline'],
      description: 'バッジの視覚的なスタイルを定義します。',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    children: {
      control: 'text',
      description: 'バッジのコンテンツ（テキストなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'デフォルト',
    variant: 'default',
  },
};

export const Secondary: Story = {
  args: {
    children: 'セカンダリ',
    variant: 'secondary',
  },
};

export const Destructive: Story = {
  args: {
    children: '破壊的',
    variant: 'destructive',
  },
};

export const Outline: Story = {
  args: {
    children: 'アウトライン',
    variant: 'outline',
  },
};
