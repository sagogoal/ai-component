import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from './separator';

const meta: Meta<typeof Separator> = {
  title: 'UI/Separator',
  component: Separator,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'セパレーターの方向を定義します。',
      table: {
        defaultValue: { summary: 'horizontal' },
      },
    },
    decorative: {
      control: 'boolean',
      description: 'セパレーターが装飾的であるかどうかを制御します。trueの場合、アクセシビリティツリーから除外されます。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    className: {
      control: 'text',
      description: 'Separatorコンポーネントに適用される追加のCSSクラスです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <div className="w-[300px]">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
        <p className="text-sm text-muted-foreground">
          オープンソースのUIコンポーネントライブラリです。
        </p>
      </div>
      <Separator className="my-4" {...args} />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>ブログ</div>
        <Separator orientation="vertical" />
        <div>ドキュメント</div>
        <Separator orientation="vertical" />
        <div>ソース</div>
      </div>
    </div>
  ),
};

export const Vertical: Story = {
  name: '垂直方向',
  args: {
    orientation: 'vertical',
  },
  render: (args) => (
    <div className="flex h-20 items-center justify-center space-x-4 text-sm">
      <div>ブログ</div>
      <Separator {...args} />
      <div>ドキュメント</div>
      <Separator {...args} />
      <div>ソース</div>
    </div>
  ),
};
