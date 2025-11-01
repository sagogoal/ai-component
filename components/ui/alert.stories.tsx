import { Terminal } from "lucide-react"
import type { Meta, StoryObj } from '@storybook/react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "./alert"

const meta = {
  title: 'UI/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive'],
      description: 'アラートの視覚的なスタイルを定義します。',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    children: {
      control: 'text',
      description: 'アラートのコンテンツ（タイトル、説明、アイコンなど）です。',
    },
    title: {
      control: 'text',
      description: 'アラートのタイトルです。',
    },
    description: {
      control: 'text',
      description: 'アラートの詳細な説明です。',
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default',
    title: 'お知らせ！',
    description: 'CLIを使ってコンポーネントをアプリに追加できます。',
  },
  render: (args) => (
    <Alert variant={args.variant}>
      <Terminal className="h-4 w-4" />
      <AlertTitle>{args.title}</AlertTitle>
      <AlertDescription>
        {args.description}
      </AlertDescription>
    </Alert>
  )
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    title: 'エラーが発生しました',
    description: 'セッションの有効期限が切れました。再度ログインしてください。',
  },
  render: (args) => (
    <Alert variant={args.variant}>
      <Terminal className="h-4 w-4" />
      <AlertTitle>{args.title}</AlertTitle>
      <AlertDescription>
        {args.description}
      </AlertDescription>
    </Alert>
  )
};
