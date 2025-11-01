import type { Meta, StoryObj } from '@storybook/react';
import { CalendarIcon } from '@radix-ui/react-icons';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';
import { Button } from './button';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from './hover-card';

const meta: Meta<typeof HoverCard> = {
  title: 'UI/HoverCard',
  component: HoverCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    children: {
      control: 'none',
      description: 'ホバーカードのコンテンツ（トリガー、コンテンツなど）です。',
    },
    open: {
      control: 'boolean',
      description: 'ホバーカードが開いているかどうかを制御します。',
    },
    onOpenChange: {
      action: 'onOpenChange',
      description: 'ホバーカードの開閉状態が変更されたときに呼び出されるコールバック関数です。',
    },
    openDelay: {
      control: 'number',
      description: 'ホバーカードが開くまでの遅延時間（ミリ秒）です。',
      table: {
        defaultValue: { summary: '700' },
      },
    },
    closeDelay: {
      control: 'number',
      description: 'ホバーカードが閉じるまでの遅延時間（ミリ秒）です。',
      table: {
        defaultValue: { summary: '300' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Button variant="link">@nextjs</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex justify-between space-x-4">
          <Avatar>
            <AvatarImage src="https://github.com/vercel.png" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@nextjs</h4>
            <p className="text-sm">
              Vercelによって作成および維持されているReactフレームワークです。
            </p>
            <div className="flex items-center pt-2">
              <CalendarIcon className="mr-2 h-4 w-4 opacity-70" />{' '}
              <span className="text-xs text-muted-foreground">
                2021年12月参加
              </span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
};
