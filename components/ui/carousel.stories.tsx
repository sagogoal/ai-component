import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardContent } from './card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './carousel';

const meta: Meta<typeof Carousel> = {
  title: 'UI/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    opts: {
      control: 'object',
      description: 'Embla Carouselのオプションオブジェクトです。',
    },
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'カルーセルのスライド方向を定義します。',
      table: {
        defaultValue: { summary: 'horizontal' },
      },
    },
    className: {
      control: 'text',
      description: 'カルーセルコンポーネントに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'カルーセルのコンテンツ（CarouselContentなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <Carousel className="w-full max-w-xs" {...args}>
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};

export const Vertical: Story = {
  name: '垂直方向',
  args: {
    orientation: 'vertical',
  },
  render: (args) => (
    <Carousel className="w-full max-w-xs h-64" {...args}>
      <CarouselContent className="-mt-1 h-[200px]">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="pt-1 md:basis-1/2">
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};
