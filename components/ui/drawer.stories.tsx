import type { Meta, StoryObj } from '@storybook/react';
import { Minus, Plus } from 'lucide-react';
import React from 'react';
import { Button } from './button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from './drawer';

const meta: Meta<typeof Drawer> = {
  title: 'UI/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    children: {
      control: 'none',
      description: 'ドロワーのコンテンツ（トリガー、コンテンツなど）です。',
    },
    open: {
      control: 'boolean',
      description: 'ドロワーが開いているかどうかを制御します。',
    },
    onOpenChange: {
      action: 'onOpenChange',
      description: 'ドロワーの開閉状態が変更されたときに呼び出されるコールバック関数です。',
    },
    direction: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'ドロワーが開く方向を定義します。',
      table: {
        defaultValue: { summary: 'bottom' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const DrawerWithState = () => {
  const [goal, setGoal] = React.useState(350);

  function onClick(adjustment: number) {
    setGoal(Math.max(200, Math.min(400, goal + adjustment)));
  }

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">ドロワーを開く</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>目標を移動</DrawerTitle>
            <DrawerDescription>毎日の活動目標を設定します。</DrawerDescription>
          </DrawerHeader>
          <div className="p-4 pb-0">
            <div className="flex items-center justify-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-full"
                onClick={() => onClick(-10)}
                disabled={goal <= 200}
              >
                <Minus className="h-4 w-4" />
                <span className="sr-only">減らす</span>
              </Button>
              <div className="flex-1 text-center">
                <div className="text-7xl font-bold tracking-tighter">
                  {goal}
                </div>
                <div className="text-[0.70rem] uppercase text-muted-foreground">
                  カロリー/日
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-full"
                onClick={() => onClick(10)}
                disabled={goal >= 400}
              >
                <Plus className="h-4 w-4" />
                <span className="sr-only">増やす</span>
              </Button>
            </div>
          </div>
          <DrawerFooter>
            <Button>送信</Button>
            <DrawerClose asChild>
              <Button variant="outline">キャンセル</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export const Default: Story = {
  name: 'デフォルト',
  render: () => <DrawerWithState />,
};
