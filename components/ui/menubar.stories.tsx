import type { Meta, StoryObj } from '@storybook/react';
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from './menubar';

const meta: Meta<typeof Menubar> = {
  title: 'UI/Menubar',
  component: Menubar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    children: {
      control: 'none',
      description: 'メニューバーのコンテンツ（メニュー、アイテムなど）です。',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'デフォルト',
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>ファイル</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            新しいタブ <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            新しいウィンドウ <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>新しいシークレットウィンドウ</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>共有</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>メールリンク</MenubarItem>
              <MenubarItem>メッセージ</MenubarItem>
              <MenubarItem>メモ</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            印刷... <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>編集</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            元に戻す <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            やり直し <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>検索</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>ウェブを検索...</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>検索...</MenubarItem>
              <MenubarItem>次を検索</MenubarItem>
              <MenubarItem>前を検索</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>切り取り</MenubarItem>
          <MenubarItem>コピー</MenubarItem>
          <MenubarItem>貼り付け</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>表示</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem>常にブックマークバーを表示</MenubarCheckboxItem>
          <MenubarCheckboxItem checked>
            常に完全なURLを表示
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>
            再読み込み <MenubarShortcut>⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled inset>
            強制再読み込み <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>フルスクリーンを切り替え</MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>サイドバーを非表示</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>プロフィール</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value="benoit">
            <MenubarRadioItem value="andy">アンディ</MenubarRadioItem>
            <MenubarRadioItem value="benoit">ブノワ</MenubarRadioItem>
            <MenubarRadioItem value="Luis">ルイス</MenubarRadioItem>
          </MenubarRadioGroup>
          <MenubarSeparator />
          <MenubarItem inset>編集...</MenubarItem>
          <MenubarSeparator />
          <MenubarItem inset>プロフィールを追加...</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
};
