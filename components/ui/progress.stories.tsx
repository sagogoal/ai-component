import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Progress } from './progress';

const meta: Meta<typeof Progress> = {
  title: 'UI/Progress',
  component: Progress,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    value: {
      control: 'number',
      description: 'プログレスバーの現在の値です。',
    },
    max: {
      control: 'number',
      description: 'プログレスバーの最大値です。',
      table: {
        defaultValue: { summary: '100' },
      },
    },
    getValueLabel: {
      control: 'none',
      description: 'アクセシビリティのために値を表示する関数です。',
    },
    className: {
      control: 'text',
      description: 'Progressコンポーネントに適用される追加のCSSクラスです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ProgressWithState = () => {
  const [progress, setProgress] = React.useState(13);

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);

  return <Progress value={progress} className="w-[60%]" />;
};

export const Default: Story = {
  name: 'デフォルト',
  render: () => <ProgressWithState />,
};
