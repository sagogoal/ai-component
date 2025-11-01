import type { Meta, StoryObj } from '@storybook/react';
import { Label } from './label';
import {
  RadioGroup,
  RadioGroupItem,
} from './radio-group';

const meta: Meta<typeof RadioGroup> = {
  title: 'UI/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    defaultValue: {
      control: 'text',
      description: 'ラジオグループの初期選択値です。',
    },
    value: {
      control: 'text',
      description: 'ラジオグループの現在の選択値です。',
    },
    onValueChange: {
      action: 'onValueChange',
      description: '選択値が変更されたときに呼び出されるコールバック関数です。',
    },
    disabled: {
      control: 'boolean',
      description: 'ラジオグループを無効にするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    name: {
      control: 'text',
      description: 'ラジオグループの名前です。',
    },
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'ラジオグループの方向を定義します。',
      table: {
        defaultValue: { summary: 'vertical' },
      },
    },
    dir: {
      control: 'radio',
      options: ['ltr', 'rtl'],
      description: 'テキストの方向を定義します。',
      table: {
        defaultValue: { summary: 'ltr' },
      },
    },
    loop: {
      control: 'boolean',
      description: 'キーボードナビゲーションがループするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    children: {
      control: 'none',
      description: 'ラジオグループのコンテンツ（RadioGroupItemなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <RadioGroup defaultValue="comfortable" {...args}>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">デフォルト</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">快適</Label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">コンパクト</Label>
      </div>
    </RadioGroup>
  ),
};
