import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './input';
import { Label } from './label';
import { Button } from './button';

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'text',
      description: '入力フィールドのタイプ（例: text, email, password, numberなど）です。',
      table: {
        defaultValue: { summary: 'text' },
      },
    },
    placeholder: {
      control: 'text',
      description: '入力フィールドに表示されるプレースホルダーテキストです。',
    },
    disabled: {
      control: 'boolean',
      description: '入力フィールドを無効にするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    value: {
      control: 'text',
      description: '入力フィールドの現在の値です。',
    },
    onChange: {
      action: 'onChange',
      description: '入力フィールドの値が変更されたときに呼び出されるコールバック関数です。',
    },
    className: {
      control: 'text',
      description: 'Inputコンポーネントに適用される追加のCSSクラスです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  args: {
    type: 'email',
    placeholder: 'メールアドレス',
  },
};

export const WithLabel: Story = {
  name: 'ラベル付き',
  render: (args) => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">メールアドレス</Label>
      <Input {...args} id="email" />
    </div>
  ),
  args: {
    type: 'email',
    placeholder: 'メールアドレス',
  },
};

export const WithButton: Story = {
  name: 'ボタン付き',
  render: (args) => (
    <div className="flex w-full max-w-sm items-center space-x-2">
      <Input {...args} />
      <Button type="submit">購読</Button>
    </div>
  ),
  args: {
    type: 'email',
    placeholder: 'メールアドレス',
  },
};

export const Disabled: Story = {
  name: '無効',
  args: {
    type: 'email',
    placeholder: 'メールアドレス',
    disabled: true,
  },
};
