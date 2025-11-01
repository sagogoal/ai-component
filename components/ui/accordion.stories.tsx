import type { Meta, StoryObj } from '@storybook/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './accordion';

const meta: Meta<typeof Accordion> = {
  title: 'UI/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'radio',
      options: ['single', 'multiple'],
      description: '一度に開くことができるアコーディオンアイテムの数を決定します。',
      table: {
        defaultValue: { summary: 'single' },
      },
    },
    collapsible: {
      control: 'boolean',
      description: 'typeが"single"の場合、現在開いているアイテムを閉じることができるようにします。',
      if: { arg: 'type', eq: 'single' },
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    className: {
      control: 'text',
      description: 'アコーディオンコンポーネントに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'アコーディオンアイテムのコンテンツです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト (シングル)',
  args: {
    type: 'single',
    collapsible: true,
    className: 'w-full',
  },
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="item-1">
        <AccordionTrigger>アクセシブルですか？</AccordionTrigger>
        <AccordionContent>
          はい。WAI-ARIAデザインパターンに準拠しています。
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>スタイルは適用されていますか？</AccordionTrigger>
        <AccordionContent>
          はい。他のコンポーネントの美学に合ったデフォルトスタイルが付属しています。
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>アニメーションはありますか？</AccordionTrigger>
        <AccordionContent>
          はい。デフォルトでアニメーションが適用されますが、必要に応じて無効にできます。
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Multiple: Story = {
  name: '複数展開',
  args: {
    type: 'multiple',
    className: 'w-full',
  },
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="item-1">
        <AccordionTrigger>アクセシブルですか？</AccordionTrigger>
        <AccordionContent>
          はい。WAI-ARIAデザインパターンに準拠しています。
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>スタイルは適用されていますか？</AccordionTrigger>
        <AccordionContent>
          はい。他のコンポーネントの美学に合ったデフォルトスタイルが付属しています。
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>アニメーションはありますか？</AccordionTrigger>
        <AccordionContent>
          はい。デフォルトでアニメーションが適用されますが、必要に応じて無効にできます。
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
