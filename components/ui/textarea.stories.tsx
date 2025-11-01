import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './textarea';
import { Label } from './label';
import { Button } from './button';

const meta: Meta<typeof Textarea> = {
  title: 'UI/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
      description: 'テキストエリアに表示されるプレースホルダーテキストです。',
    },
    disabled: {
      control: 'boolean',
      description: 'テキストエリアを無効にするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    value: {
      control: 'text',
      description: 'テキストエリアの現在の値です。',
    },
    onChange: {
      action: 'onChange',
      description: 'テキストエリアの値が変更されたときに呼び出されるコールバック関数です。',
    },
    className: {
      control: 'text',
      description: 'Textareaコンポーネントに適用される追加のCSSクラスです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  args: {
    placeholder: 'ここにメッセージを入力してください。',
  },
};

export const WithLabel: Story = {
  name: 'ラベル付き',
  render: (args) => (
    <div className="grid w-full gap-1.5">
      <Label htmlFor="message">あなたのメッセージ</Label>
      <Textarea placeholder="ここにメッセージを入力してください。" id="message" {...args} />
    </div>
  ),
};

export const WithButton: Story = {
  name: 'ボタン付き',
  render: (args) => (
    <div className="grid w-full gap-1.5">
      <Label htmlFor="message-2">あなたのメッセージ</Label>
      <Textarea placeholder="ここにメッセージを入力してください。" id="message-2" {...args} />
      <Button>メッセージを送信</Button>
    </div>
  ),
};

export const Disabled: Story = {
  name: '無効',
  args: {
    placeholder: 'ここにメッセージを入力してください。',
    disabled: true,
  },
};
