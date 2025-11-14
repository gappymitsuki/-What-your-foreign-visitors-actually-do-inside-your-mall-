import React from 'react'
import { Button } from './Button'

export const CTA: React.FC = () => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            インバウンドの"館内回遊"を、<br />
            次の一手のヒントに変えませんか？
          </h2>

          <div className="max-w-3xl mx-auto space-y-6 text-lg md:text-xl text-gray-300 mb-12">
            <p className="leading-relaxed">
              館内の動きが見えることで、テナントには送客データを、利用者には快適な館内体験を、運営側には施策の根拠を提供できます。
            </p>
            <p className="leading-relaxed text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              「なんとなく回遊している」を、「データで説明できる戦略」に変える。
            </p>
            <p className="leading-relaxed">
              それが、Gappyの役割です。
            </p>
            <p className="leading-relaxed text-xl">
              まずは1フロア、1エリアから。<br />
              小さく始めて、大きく展開する。そんなPoCから始めてみませんか？
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button variant="primary" className="text-xl px-12 py-6">
              サービス資料を請求する
            </Button>
            <Button variant="secondary" className="text-xl px-12 py-6">
              フロア単位のPoCを相談する
            </Button>
          </div>
        </div>

        {/* Stats section */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/20">
          <div className="text-center">
            <div className="text-5xl font-bold text-orange-500 mb-2">15〜120分</div>
            <div className="text-gray-400">訪日客のスキマ時間を<br />館内回遊に変換</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-orange-500 mb-2">10+</div>
            <div className="text-gray-400">対応言語で<br />多言語案内を実現</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-orange-500 mb-2">100%</div>
            <div className="text-gray-400">行動データを<br />可視化・レポート</div>
          </div>
        </div>
      </div>
    </section>
  )
}
