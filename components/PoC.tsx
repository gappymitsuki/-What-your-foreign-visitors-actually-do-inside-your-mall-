import React from 'react'
import { Section } from './Section'

export const PoC: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: '対象フロア / 館内エリアの選定',
      description: 'インバウンド客が多いフロア、または課題感の強いエリアを1つ選定',
      icon: '📍',
    },
    {
      number: '2',
      title: 'QR設置場所の決定',
      description: '入口 / エレベーター前 / インフォメーション / フロアマップ横など、自然に目に入る場所に設置',
      icon: '📱',
    },
    {
      number: '3',
      title: '対象テナント・コンテンツの選定',
      description: '参加テナント（5〜10店舗程度）を決め、掲載コンテンツを作成',
      icon: '🏪',
    },
    {
      number: '4',
      title: '実証期間の設定',
      description: '2〜3ヶ月の期間でデータを収集・分析',
      icon: '📅',
    },
    {
      number: '5',
      title: 'レポート共有・振り返りミーティング',
      description: '月次レポートの共有と、施策の振り返りを実施',
      icon: '📊',
    },
  ]

  return (
    <Section background="white" id="poc">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
          まずは1フロア・1エリアから、<br />
          PoCとしてテストできます。
        </h2>
        <p className="text-xl text-gray-600">
          全館導入の前に、小さなエリアで効果とオペレーションを確認できる仕組みを用意しています。
        </p>
      </div>

      <div className="mb-12">
        <h3 className="text-2xl font-bold text-navy-900 mb-8 text-center">PoCの進め方（例）</h3>
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-300 via-orange-500 to-orange-300 transform -translate-x-1/2"></div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative flex items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content card */}
                <div className="flex-1">
                  <div className={`bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  }`}>
                    <div className="flex items-start gap-4">
                      <div className="text-4xl flex-shrink-0">{step.icon}</div>
                      <div>
                        <div className="text-sm text-orange-600 font-bold mb-1">STEP {step.number}</div>
                        <h4 className="text-xl font-bold text-navy-900 mb-2">{step.title}</h4>
                        <p className="text-gray-600 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Number circle (center) */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg">
                    {step.number}
                  </div>
                </div>

                {/* Empty space for alignment */}
                <div className="hidden md:block flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-xl p-8">
          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">💡</div>
            <div>
              <h4 className="text-xl font-bold text-navy-900 mb-3">小さく始めて、大きく展開</h4>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                全館導入の前に、小さなエリアで効果とオペレーションを確認できます。
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                「まず試してみる」ことで、館内への展開イメージが具体的になります。
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
