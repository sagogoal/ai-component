import type { Meta, StoryObj } from '@storybook/react';
import { Button } from "./button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card"

const meta = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'none',
      description: 'カードのコンテンツ（ヘッダー、コンテンツ、フッターなど）です。',
    },
    className: {
      control: 'text',
      description: 'カードコンポーネントに適用される追加のCSSクラスです。',
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <Card {...args} className="w-[350px]">
      <CardHeader>
        <CardTitle>プロジェクトを作成</CardTitle>
        <CardDescription>ワンクリックで新しいプロジェクトをデプロイします。</CardDescription>
      </CardHeader>
      <CardContent>
        <p>カードコンテンツ</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">キャンセル</Button>
        <Button>デプロイ</Button>
      </CardFooter>
    </Card>
  )
};
