import React from 'react'
import { Section } from './Section'

export const Solution: React.FC = () => {
  const pillars = [
    {
      number: '1',
      title: 'QR / Webでの多言語コンシェルジュ',
      description: '訪日客の「今から何ができる？」に、リアルタイムで応える',
      icon: '🌐',
    },
    {
      number: '2',
      title: 'テナント・フロアへの送客トラッキング',
      description: 'どのコンテンツが、どのテナントに送客したかを可視化',
      icon: '📲',
    },
    {
      number: '3',
      title: 'ダッシュボードによる可視化',
      description: '国籍・時間帯・フロア別に、回遊の全体像を把握',
      icon: '📈',
    },
  ]

  const features = [
    'カフェ・展望スポット',
    '体験型テナント・ワークショップ',
    'タックスフリーカウンター・荷物預かり',
    'フォトスポット・イベントスペース',
  ]

  return (
    <Section background="white" id="solution">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
          館内の"スキマ時間"を、<br />
          テナント送客と行動データに変える仕組み。
        </h2>
        <p className="text-xl text-gray-600">
          Gappyは、訪日客の「15〜120分のスキマ時間」を館内回遊に変えるレコメンドツールです。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <h3 className="text-2xl font-bold text-navy-900 mb-6 flex items-center gap-3">
            <span className="text-3xl">🎯</span>
            Gappyの役割
          </h3>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            館内各所に設置したQRコードやデジタルサイネージから、訪日客に「今いるフロア・館内でできること」を多言語で案内します。
          </p>
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 text-gray-700">
                <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                <span className="text-lg">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-navy-900 mb-6 flex items-center gap-3">
            <span className="text-3xl">📊</span>
            取得できるデータ
          </h3>
          <div className="bg-gradient-to-br from-navy-50 to-blue-50 rounded-xl p-6 border border-navy-200">
            <div className="space-y-4">
              {['QRスキャン', 'コンテンツ閲覧', 'テナント訪問', '体験利用'].map((step, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-lg font-semibold text-navy-900">{step}</div>
                  </div>
                  {index < 3 && (
                    <div className="text-gray-400">→</div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-6 leading-relaxed">
              一連の流れをレポート化し、館内行動の全体像を把握できます。
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-navy-900 mb-8 text-center">3つの柱</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-orange-500"
            >
              <div className="text-5xl mb-4">{pillar.icon}</div>
              <div className="text-4xl font-bold text-orange-500 mb-3">{pillar.number}</div>
              <h4 className="text-xl font-bold text-navy-900 mb-3">{pillar.title}</h4>
              <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
