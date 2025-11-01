import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { Input } from './input';
import { Label } from './label';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet';

const meta: Meta<typeof Sheet> = {
  title: 'UI/Sheet',
  component: Sheet,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    children: {
      control: 'none',
      description: 'シートのコンテンツ（トリガー、コンテンツなど）です。',
    },
    open: {
      control: 'boolean',
      description: 'シートが開いているかどうかを制御します。',
    },
    onOpenChange: {
      action: 'onOpenChange',
      description: 'シートの開閉状態が変更されたときに呼び出されるコールバック関数です。',
    },
    defaultOpen: {
      control: 'boolean',
      description: 'シートの初期開閉状態を定義します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    modal: {
      control: 'boolean',
      description: 'シートがモーダルとして動作するかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'シートが開く方向を定義します。',
      table: {
        defaultValue: { summary: 'right' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger asChild>
        <Button variant="outline">開く</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>プロフィールを編集</SheetTitle>
          <SheetDescription>
            ここでプロフィールを変更してください。完了したら保存をクリックしてください。
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              名前
            </Label>
            <Input id="name" value="ペドロ・デュアルテ" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="username" className="text-right">
              ユーザー名
            </Label>
            <Input id="username" value="@peduarte" className="col-span-3" />
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button type="submit">変更を保存</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};
