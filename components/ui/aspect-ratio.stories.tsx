import type { Meta, StoryObj } from '@storybook/react';
import { AspectRatio } from './aspect-ratio';

const meta: Meta<typeof AspectRatio> = {
  title: 'UI/AspectRatio',
  component: AspectRatio,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    ratio: {
      control: 'number',
      description: '要素の望ましいアスペクト比を定義します（例: 16 / 9）。',
    },
    children: {
      control: 'none',
      description: 'アスペクト比が適用されるコンテンツです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '16 / 9',
  args: {
    ratio: 16 / 9,
  },
  render: (args) => (
    <div className="w-[450px]">
      <AspectRatio {...args} className="bg-muted">
        <img
          src="/globe.svg"
          alt="地球のSVG画像"
          className="rounded-md object-contain w-full h-full p-4"
        />
      </AspectRatio>
    </div>
  ),
};

export const Square: Story = {
  name: '1 / 1',
  args: {
    ratio: 1 / 1,
  },
  render: (args) => (
    <div className="w-[300px]">
      <AspectRatio {...args} className="bg-muted">
        <img
          src="/globe.svg"
          alt="地球のSVG画像"
          className="rounded-md object-contain w-full h-full p-4"
        />
      </AspectRatio>
    </div>
  ),
};
