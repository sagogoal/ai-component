import type { Meta, StoryObj } from '@storybook/react';
import {
  ScrollArea,
  ScrollBar,
} from './scroll-area';
import { Separator } from './separator';
import React from 'react';

const meta: Meta<typeof ScrollArea> = {
  title: 'UI/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    type: {
      control: 'radio',
      options: ['auto', 'always', 'scroll', 'hover'],
      description: 'スクロールバーの表示タイプを定義します。',
      table: {
        defaultValue: { summary: 'hover' },
      },
    },
    scrollHideDelay: {
      control: 'number',
      description: 'スクロールバーが非表示になるまでの遅延時間（ミリ秒）です。',
      table: {
        defaultValue: { summary: '600' },
      },
    },
    className: {
      control: 'text',
      description: 'ScrollAreaコンポーネントに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'スクロールエリアのコンテンツです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const tags = Array.from({ length: 50 }).map(
  (_, i) => `v1.2.0-beta.${50 - i}`
);

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <ScrollArea className="h-72 w-48 rounded-md border" {...args}>
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">タグ</h4>
        {tags.map((tag) => (
          <React.Fragment key={tag}>
            <div className="text-sm">
              {tag}
            </div>
            <Separator className="my-2" />
          </React.Fragment>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  name: '水平方向',
  render: (args) => (
    <ScrollArea className="w-96 whitespace-nowrap rounded-md border" {...args}>
      <div className="flex w-max space-x-4 p-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <figure key={i} className="shrink-0">
            <div className="h-20 w-20 rounded-md border flex items-center justify-center text-2xl font-bold">
              {i + 1}
            </div>
            <figcaption className="pt-2 text-xs text-muted-foreground">
              写真 {i + 1}
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
};
