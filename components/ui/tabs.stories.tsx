import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { Input } from './input';
import { Label } from './label';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from './tabs';

const meta: Meta<typeof Tabs> = {
  title: 'UI/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    defaultValue: {
      control: 'text',
      description: 'タブの初期選択値です。',
    },
    value: {
      control: 'text',
      description: 'タブの現在の選択値です。',
    },
    onValueChange: {
      action: 'onValueChange',
      description: '選択値が変更されたときに呼び出されるコールバック関数です。',
    },
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'タブの方向を定義します。',
      table: {
        defaultValue: { summary: 'horizontal' },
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
    activationMode: {
      control: 'radio',
      options: ['automatic', 'manual'],
      description: 'タブの有効化モードを定義します。',
      table: {
        defaultValue: { summary: 'automatic' },
      },
    },
    className: {
      control: 'text',
      description: 'Tabsコンポーネントに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'タブのコンテンツ（タブリスト、タブコンテンツなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <Tabs defaultValue="account" className="w-[400px]" {...args}>
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">アカウント</TabsTrigger>
        <TabsTrigger value="password">パスワード</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <div className="rounded-md border p-6">
          <div className="space-y-1">
            <h3 className="text-lg font-medium">アカウント</h3>
            <p className="text-sm text-muted-foreground">
              ここでアカウントを変更してください。完了したら保存をクリックしてください。
            </p>
          </div>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                名前
              </Label>
              <Input id="name" defaultValue="ペドロ・デュアルテ" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="username" className="text-right">
                ユーザー名
              </Label>
              <Input id="username" defaultValue="@peduarte" className="col-span-3" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button>変更を保存</Button>
          </div>
        </div>
      </TabsContent>
      <TabsContent value="password">
        <div className="rounded-md border p-6">
          <div className="space-y-1">
            <h3 className="text-lg font-medium">パスワード</h3>
            <p className="text-sm text-muted-foreground">
              ここでパスワードを変更してください。保存後、ログアウトされます。
            </p>
          </div>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="current" className="text-right">
                現在のパスワード
              </Label>
              <Input id="current" type="password" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="new" className="text-right">
                新しいパスワード
              </Label>
              <Input id="new" type="password" className="col-span-3" />
            </div>
          </div>
          <div className="flex justify-end">
            <Button>パスワードを保存</Button>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  ),
};
