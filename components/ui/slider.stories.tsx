import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from './slider';

const meta: Meta<typeof Slider> = {
  title: 'UI/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    defaultValue: {
      control: 'array',
      description: 'スライダーの初期値です。',
    },
    value: {
      control: 'array',
      description: 'スライダーの現在の値です。',
    },
    onValueChange: {
      action: 'onValueChange',
      description: 'スライダーの値が変更されたときに呼び出されるコールバック関数です。',
    },
    max: {
      control: 'number',
      description: 'スライダーの最大値です。',
      table: {
        defaultValue: { summary: '100' },
      },
    },
    min: {
      control: 'number',
      description: 'スライダーの最小値です。',
      table: {
        defaultValue: { summary: '0' },
      },
    },
    step: {
      control: 'number',
      description: 'スライダーのステップ増分です。',
      table: {
        defaultValue: { summary: '1' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'スライダーを無効にするかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'スライダーの方向を定義します。',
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
    inverted: {
      control: 'boolean',
      description: 'スライダーの方向を反転するかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    minStepsBetweenThumbs: {
      control: 'number',
      description: '2つのサム間の最小ステップ数です。',
      table: {
        defaultValue: { summary: '0' },
      },
    },
    className: {
      control: 'text',
      description: 'Sliderコンポーネントに適用される追加のCSSクラスです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
    className: 'w-[60%]',
  },
};

export const Range: Story = {
  name: '範囲',
  args: {
    defaultValue: [25, 75],
    max: 100,
    step: 1,
    className: 'w-[60%]',
  },
};

export const Disabled: Story = {
  name: '無効',
  args: {
    defaultValue: [50],
    max: 100,
    step: 1,
    className: 'w-[60%]',
    disabled: true,
  },
};
