import type { Metadata } from 'next'
import { Noto_Sans_JP } from 'next/font/google'
import './globals.css'

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Gappy - 訪日客の館内行動を見える化 | 商業施設向けインバウンドソリューション',
  description: 'インバウンド客の館内回遊をデータ化。QRコード×多言語レコメンドで、テナント送客とキャンペーン効果を可視化します。',
  keywords: '商業施設, インバウンド, 館内回遊, テナント送客, データ分析, 訪日客, マーケティング',
  openGraph: {
    title: 'Gappy - 訪日客の館内行動を見える化',
    description: 'インバウンド客の館内回遊をデータ化し、テナント送客とキャンペーン効果を可視化します。',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className={notoSansJP.className}>{children}</body>
    </html>
  )
}
