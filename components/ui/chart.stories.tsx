import type { Meta, StoryObj } from '@storybook/react';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from './chart';

const meta: Meta<typeof ChartContainer> = {
  title: 'UI/Chart',
  component: ChartContainer,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    config: {
      control: 'object',
      description: 'チャートのデータキー、ラベル、色などを定義する設定オブジェクトです。',
    },
    className: {
      control: 'text',
      description: 'チャートコンテナに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'チャートのコンテンツ（BarChartなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const chartData = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: 'デスクトップ',
    color: 'hsl(var(--primary))',
  },
  mobile: {
    label: 'モバイル',
    color: 'hsl(var(--secondary))',
  },
} satisfies ChartConfig;

export const BarChartExample: Story = {
  name: '棒グラフ',
  render: (args) => (
    <Card className="w-[450px]">
      <CardHeader>
        <CardTitle>棒グラフ</CardTitle>
        <CardDescription>2024年1月〜6月</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full" {...args}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="text-xs text-muted-foreground">
          過去6ヶ月間の総訪問者数を示しています
        </div>
      </CardFooter>
    </Card>
  ),
};
