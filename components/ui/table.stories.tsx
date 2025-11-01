import type { Meta, StoryObj } from '@storybook/react';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './table';

const meta: Meta<typeof Table> = {
  title: 'UI/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'テーブルコンポーネントに適用される追加のCSSクラスです。',
    },
    children: {
      control: 'none',
      description: 'テーブルのコンテンツ（キャプション、ヘッダー、ボディ、フッターなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const invoices = [
  {
    invoice: 'INV001',
    paymentStatus: '支払い済み',
    totalAmount: '$250.00',
    paymentMethod: 'クレジットカード',
  },
  {
    invoice: 'INV002',
    paymentStatus: '保留中',
    totalAmount: '$150.00',
    paymentMethod: 'PayPal',
  },
  {
    invoice: 'INV003',
    paymentStatus: '未払い',
    totalAmount: '$350.00',
    paymentMethod: '銀行振込',
  },
  {
    invoice: 'INV004',
    paymentStatus: '支払い済み',
    totalAmount: '$450.00',
    paymentMethod: 'クレジットカード',
  },
  {
    invoice: 'INV005',
    paymentStatus: '支払い済み',
    totalAmount: '$550.00',
    paymentMethod: 'PayPal',
  },
  {
    invoice: 'INV006',
    paymentStatus: '保留中',
    totalAmount: '$200.00',
    paymentMethod: '銀行振込',
  },
  {
    invoice: 'INV007',
    paymentStatus: '未払い',
    totalAmount: '$300.00',
    paymentMethod: 'クレジットカード',
  },
];

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <Table {...args}>
      <TableCaption>最近の請求書リスト。</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">請求書</TableHead>
          <TableHead>ステータス</TableHead>
          <TableHead>支払い方法</TableHead>
          <TableHead className="text-right">金額</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice}>
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>合計</TableCell>
          <TableCell className="text-right">$2250.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};
