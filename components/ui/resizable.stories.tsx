import type { Meta, StoryObj } from '@storybook/react';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from './resizable';

const meta: Meta<typeof ResizablePanelGroup> = {
  title: 'UI/Resizable',
  component: ResizablePanelGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    direction: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'リサイズ可能なパネルグループの方向を定義します。',
      table: {
        defaultValue: { summary: 'horizontal' },
      },
    },
    onLayout: {
      action: 'onLayout',
      description: 'レイアウトが変更されたときに呼び出されるコールバック関数です。',
    },
    autoSaveId: {
      control: 'text',
      description: 'レイアウトを自動保存するためのIDです。',
    },
    className: {
      control: 'text',
      description: 'ResizablePanelGroupコンポーネントに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'リサイズ可能なパネルグループのコンテンツ（ResizablePanel、ResizableHandleなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  name: '水平方向',
  render: (args) => (
    <ResizablePanelGroup
      direction="horizontal"
      className="min-h-[200px] max-w-md rounded-lg border"
      {...args}
    >
      <ResizablePanel defaultSize={25}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">一つ</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={75}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">二つ</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};

export const Vertical: Story = {
  name: '垂直方向',
  render: (args) => (
    <ResizablePanelGroup
      direction="vertical"
      className="min-h-[200px] max-w-md rounded-lg border"
      {...args}
    >
      <ResizablePanel defaultSize={25}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">一つ</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={75}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">二つ</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};
