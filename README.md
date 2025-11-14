# Gappy 商業施設向けランディングページ

訪日客の館内行動を見える化し、テナント送客とキャンペーン効果をデータで支援する「Gappy」のB2B向けランディングページです。

## 🚀 クイックスタート

### 開発環境のセットアップ

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて確認できます。

### 本番ビルド

```bash
# 本番用ビルド
npm run build

# 本番サーバーの起動
npm start
```

## 📦 技術スタック

- **Next.js 14** - React フレームワーク
- **TypeScript** - 型安全性
- **Tailwind CSS** - スタイリング
- **Noto Sans JP** - 日本語フォント最適化

## 🎨 デザインコンセプト

- **トーン**: 商業施設の公式資料のような落ち着きとインバウンドの軽やかさの両立
- **カラー**:
  - メイン: ネイビー / ダークグレー（信頼感・ビジネス感）
  - アクセント: オレンジ / ライトブルー（インバウンド・活気）
- **レイアウト**: モバイルファーストの縦長デザイン、セクションごとに明確な区切り

## 📱 主要セクション

1. **Hero** - ファーストビュー / メインメッセージ
2. **Problems** - 現状の課題整理
3. **Solution** - Gappyのソリューション概要
4. **Scenarios** - 館内回遊シナリオ
5. **Dashboard** - ダッシュボード・レポートイメージ
6. **Benefits** - 導入メリット
7. **PoC** - 実証実験モデル
8. **FAQ** - よくある質問
9. **CTA** - 資料請求 / 相談への誘導
10. **Footer** - フッター

## 🚢 デプロイ

### Vercel へのデプロイ（推奨）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/your-repo)

1. GitHubリポジトリに push
2. Vercel でプロジェクトをインポート
3. 自動的にビルド・デプロイが実行されます

### 手動デプロイ

```bash
# Vercel CLI のインストール
npm install -g vercel

# デプロイ
vercel

# 本番環境へデプロイ
vercel --prod
```

## 📝 カスタマイズ

### CTA ボタンのリンク先変更

`components/Hero.tsx`, `components/CTA.tsx` のボタンコンポーネントに `onClick` や `href` を追加してください。

### 色の変更

`tailwind.config.ts` でカラーパレットをカスタマイズできます。

### コンテンツの編集

各セクションのコンポーネントファイル（`components/*.tsx`）を編集してください。

## 📄 ライセンス

© 2024 Gappy. All rights reserved.
