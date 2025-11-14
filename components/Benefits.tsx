import React from 'react'
import { Section } from './Section'

export const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: '🤝',
      title: 'テナント・フロアへの送客説明に',
      points: [
        'どの国籍が、どの時間帯に、どのテナントカテゴリを利用しているかを数値で示せる',
        '新規テナント誘致の際、「インバウンド送客実績」を具体的にプレゼンできる',
        '既存テナントとの定例MTGで、送客状況を共有しやすくなる',
      ],
    },
    {
      icon: '🔄',
      title: '館内キャンペーンのPDCAに',
      points: [
        'キャンペーン実施前後で、対象エリアの回遊・利用に変化があったかを比較できる',
        'サイン・ポップアップ・デジタルサイネージの配置見直しに活かせる',
        '「なんとなく効果があった」ではなく、「◯◯%増加した」と説明できる',
      ],
    },
    {
      icon: '🎯',
      title: 'インバウンド向けサービス設計に',
      points: [
        '「待ち時間・乗り継ぎ時間に訪日客が何をしているか」を把握できる',
        'それに合わせた新メニュー・新サービス（短時間体験 / 手荷物預かり / 多言語案内強化）の企画に活用',
        '訪日客の動線・ニーズを「勘」ではなく「データ」で語れる',
      ],
    },
  ]

  return (
    <Section background="gray" id="benefits">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
          テナント説明・館内施策・インバウンド戦略の<br />
          "共通言語"になります。
        </h2>
        <p className="text-xl text-gray-600">
          Gappyの導入で、施設運営のさまざまなシーンに"データ"という共通言語が生まれます。
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="bg-gradient-to-br from-navy-800 to-navy-700 text-white p-6">
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold">{benefit.title}</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {benefit.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-4 h-4 text-orange-600"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <span className="text-gray-700 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
