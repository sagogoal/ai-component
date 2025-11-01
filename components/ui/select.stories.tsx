import type { Meta, StoryObj } from '@storybook/react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from './select';

const meta: Meta<typeof Select> = {
  title: 'UI/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    defaultValue: {
      control: 'text',
      description: 'セレクトボックスの初期選択値です。',
    },
    value: {
      control: 'text',
      description: 'セレクトボックスの現在の選択値です。',
    },
    onValueChange: {
      action: 'onValueChange',
      description: '選択値が変更されたときに呼び出されるコールバック関数です。',
    },
    open: {
      control: 'boolean',
      description: 'セレクトボックスが開いているかどうかを制御します。',
    },
    onOpenChange: {
      action: 'onOpenChange',
      description: 'セレクトボックスの開閉状態が変更されたときに呼び出されるコールバック関数です。',
    },
    disabled: {
      control: 'boolean',
      description: 'セレクトボックスを無効にするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    name: {
      control: 'text',
      description: 'セレクトボックスの名前です。',
    },
    required: {
      control: 'boolean',
      description: 'セレクトボックスが必須入力かどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      control: 'none',
      description: 'セレクトボックスのコンテンツ（トリガー、コンテンツなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <Select {...args}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="果物を選択" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>果物</SelectLabel>
          <SelectItem value="apple">りんご</SelectItem>
          <SelectItem value="banana">バナナ</SelectItem>
          <SelectItem value="blueberry">ブルーベリー</SelectItem>
          <SelectItem value="grapes">ぶどう</SelectItem>
          <SelectItem value="pineapple">パイナップル</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};
