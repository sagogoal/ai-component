import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from './navigation-menu';

const meta: Meta<typeof NavigationMenu> = {
  title: 'UI/NavigationMenu',
  component: NavigationMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    children: {
      control: 'none',
      description: 'ナビゲーションメニューのコンテンツ（メニューリスト、アイテムなど）です。',
    },
    delayDuration: {
      control: 'number',
      description: 'メニューが開くまでの遅延時間（ミリ秒）です。',
      table: {
        defaultValue: { summary: '200' },
      },
    },
    skipDelayDuration: {
      control: 'number',
      description: 'メニューをスキップして開くまでの遅延時間（ミリ秒）です。',
      table: {
        defaultValue: { summary: '300' },
      },
    },
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'ナビゲーションメニューの方向を定義します。',
      table: {
        defaultValue: { summary: 'horizontal' },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ListItem = React.forwardRef<
  React.ElementRef<'a'>,
  React.ComponentPropsWithoutRef<'a'>
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = 'ListItem';

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>はじめに</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <a
                    className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                    href="/"
                  >
                    <div className="mb-2 mt-4 text-lg font-medium">
                      shadcn/ui
                    </div>
                    <p className="text-sm leading-tight text-muted-foreground">
                      Radix UIプリミティブとTailwind CSSを使用して構築された、美しくデザインされたコンポーネントです。アクセシブルでカスタマイズ可能、オープンソースです。
                    </p>
                  </a>
                </NavigationMenuLink>
              </li>
              <ListItem href="/docs" title="はじめに">
                Radix UIとTailwind CSSを使用して構築された再利用可能なコンポーネントです。
              </ListItem>
              <ListItem href="/docs/installation" title="インストール">
                依存関係のインストール方法とアプリの構造化方法。
              </ListItem>
              <ListItem href="/docs/primitives/typography" title="タイポグラフィ">
                見出し、段落、リストなどのスタイル。
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>コンポーネント</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              <ListItem title="アラートダイアログ" href="/docs/primitives/alert-dialog">
                重要なコンテンツでユーザーを中断し、応答を期待するモーダルダイアログです。
              </ListItem>
              <ListItem title="ホバーカード" href="/docs/primitives/hover-card">
                視覚的なユーザーがリンクの背後にあるコンテンツをプレビューするためのものです。
              </ListItem>
              <ListItem title="プログレス" href="/docs/primitives/progress">
                タスクの完了進捗状況を示すインジケーターを表示します。通常はプログレスバーとして表示されます。
              </ListItem>
              <ListItem title="スクロールエリア" href="/docs/primitives/scroll-area">
                コンテンツを視覚的または意味的に分離します。
              </ListItem>
              <ListItem title="タブ" href="/docs/primitives/tabs">
                タブパネルとして知られる、一度に1つずつ表示されるレイヤー化されたコンテンツのセットです。
              </ListItem>
              <ListItem title="ツールチップ" href="/docs/primitives/tooltip">
                要素がキーボードフォーカスを受けたり、マウスが要素の上にホバーしたりしたときに、要素に関連する情報を表示するポップアップです。
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs" className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
            ドキュメント
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};
