import React from 'react'
import { Section } from './Section'

export const Problems: React.FC = () => {
  const problems = [
    {
      icon: '📍',
      text: 'インバウンド客が、館内のどのフロア・どのテナントを回遊しているのかが分からない',
    },
    {
      icon: '📊',
      text: 'キャンペーンやサイン計画の効果が、「売上」以外の指標で測りづらい',
    },
    {
      icon: '🤝',
      text: 'テナントからの「インバウンド送客の状況を知りたい」という声に、十分応えられていない',
    },
    {
      icon: '🚉',
      text: '駅直結・駅ナカの場合、「駅利用」なのか「館内回遊」なのかが把握しづらい',
    },
  ]

  return (
    <Section background="gray" id="problems">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
          館内の"どこで・誰が・何をしているか"を、<br />
          説明するのが難しい。
        </h2>
        <p className="text-xl text-gray-600">
          商業施設・駅ビル・駅ナカの運営担当者が、日々直面している課題です。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {problems.map((problem, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl flex-shrink-0">{problem.icon}</div>
              <p className="text-lg text-gray-700 leading-relaxed">{problem.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-6 max-w-4xl mx-auto">
        <p className="text-lg text-gray-800 leading-relaxed">
          これらの理由で、次の投資判断やリーシング戦略が
          <span className="font-bold text-orange-600">"勘と経験"</span>
          に寄りがちになっています。
          <br />
          数値で示せないことが、施策の説得力を下げ、テナントとの対話を難しくしています。
        </p>
      </div>
    </Section>
  )
}
