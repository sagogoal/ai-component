import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Calendar } from './calendar';

const meta: Meta<typeof Calendar> = {
  title: 'UI/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    mode: {
      control: 'radio',
      options: ['single', 'multiple', 'range'],
      description: 'カレンダーの選択モードを定義します（単一選択、複数選択、範囲選択）。',
      table: {
        defaultValue: { summary: 'single' },
      },
    },
    selected: {
      control: 'object',
      description: '選択されている日付です。',
    },
    onSelect: {
      action: 'onSelect',
      description: '日付が選択されたときに呼び出されるコールバック関数です。',
    },
    className: {
      control: 'text',
      description: 'カレンダーコンポーネントに適用される追加のCSSクラスです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const CalendarWithState = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-md border"
    />
  );
};

export const Default: Story = {
  name: 'デフォルト (単一選択)',
  render: () => <CalendarWithState />,
};
