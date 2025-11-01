import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { Toaster } from './sonner';
import { toast } from 'sonner';

const meta: Meta<typeof Toaster> = {
  title: 'UI/Sonner',
  component: Toaster,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    position: {
      control: 'select',
      options: [
        'top-left',
        'top-center',
        'top-right',
        'bottom-left',
        'bottom-center',
        'bottom-right',
      ],
      description: 'トーストが表示される位置を定義します。',
      table: {
        defaultValue: { summary: 'bottom-right' },
      },
    },
    richColors: {
      control: 'boolean',
      description: 'トーストにリッチな色を適用するかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    closeButton: {
      control: 'boolean',
      description: 'トーストに閉じるボタンを表示するかどうかを制御します。',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    duration: {
      control: 'number',
      description: 'トーストが表示される時間（ミリ秒）です。',
      table: {
        defaultValue: { summary: '4000' },
      },
    },
    theme: {
      control: 'select',
      options: ['light', 'dark', 'system'],
      description: 'トーストのテーマを定義します。',
      table: {
        defaultValue: { summary: 'system' },
      },
    },
    className: {
      control: 'text',
      description: 'Toasterコンポーネントに適用される追加のCSSクラスです。',
    },
    toastOptions: {
      control: 'object',
      description: '個々のトーストに適用されるオプションです。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Button
        variant="outline"
        onClick={() =>
          toast('イベントが作成されました', {
            description: '2023年12月3日(日) 午前9:00',
            action: { label: '元に戻す', onClick: () => console.log('元に戻す') },
          })
        }
      >
        トーストを表示
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.success('イベントが正常に作成されました', {
            description: '2023年12月3日(日) 午前9:00',
          })
        }
      >
        成功トーストを表示
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error('イベントの作成に失敗しました', {
            description: '2023年12月3日(日) 午前9:00',
          })
        }
      >
        エラーとトーストを表示
      </Button>
      <Toaster {...args} />
    </div>
  ),
};
