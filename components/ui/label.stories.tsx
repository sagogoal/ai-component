import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './checkbox';
import { Label } from './label';

const meta: Meta<typeof Label> = {
  title: 'UI/Label',
  component: Label,
  tags: ['autodocs'],
  argTypes: {
    htmlFor: {
      control: 'text',
      description: 'ラベルが関連付けられている要素のIDです。',
    },
    children: {
      control: 'text',
      description: 'ラベルのコンテンツ（テキストなど）です。',
    },
    className: {
      control: 'text',
      description: 'Labelコンポーネントに適用される追加のCSSクラスです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <div>
      <div className="flex items-center space-x-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms" {...args}>
          利用規約に同意する
        </Label>
      </div>
    </div>
  ),
};
