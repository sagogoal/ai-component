import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './tooltip';

const meta: Meta<typeof Tooltip> = {
  title: 'UI/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    delayDuration: {
      control: 'number',
      description: 'ツールチップが表示されるまでの遅延時間（ミリ秒）です。',
      table: {
        defaultValue: { summary: '700' },
      },
    },
    skipDelayDuration: {
      control: 'number',
      description: 'ツールチップをスキップして表示するまでの遅延時間（ミリ秒）です。',
      table: {
        defaultValue: { summary: '300' },
      },
    },
    disableHoverableContent: {
      control: 'boolean',
      description: 'ホバー可能なコンテンツを無効にするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      control: 'none',
      description: 'ツールチップのコンテンツ（トリガー、コンテンツなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <TooltipProvider {...args}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">ホバー</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>ライブラリに追加</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};
