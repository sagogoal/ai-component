import type { Meta, StoryObj } from '@storybook/react';
import { ChevronsUpDown } from 'lucide-react';
import React from 'react';
import { Button } from './button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './collapsible';

const meta: Meta<typeof Collapsible> = {
  title: 'UI/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: '折りたたみ可能な要素が開いているかどうかを制御します。',
    },
    onOpenChange: {
      action: 'onOpenChange',
      description: '折りたたみ可能な要素の開閉状態が変更されたときに呼び出されるコールバック関数です。',
    },
    className: {
      control: 'text',
      description: 'Collapsibleコンポーネントに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'Collapsibleのコンテンツ（トリガー、コンテンツなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const CollapsibleWithState = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="w-[350px] space-y-2"
    >
      <div className="flex items-center justify-between space-x-4 px-4">
        <h4 className="text-sm font-semibold">
          @peduarte が3つのリポジトリにスターを付けました
        </h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="w-9 p-0">
            <ChevronsUpDown className="h-4 w-4" />
            <span className="sr-only">切り替え</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-3 font-mono text-sm">
        @radix-ui/primitives
      </div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border px-4 py-3 font-mono text-sm">
          @radix-ui/colors
        </div>
        <div className="rounded-md border px-4 py-3 font-mono text-sm">
          @stitches/react
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export const Default: Story = {
  name: 'デフォルト',
  render: () => <CollapsibleWithState />,
};
