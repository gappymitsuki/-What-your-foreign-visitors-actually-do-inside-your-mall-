import React from 'react'
import { Section } from './Section'

export const Scenarios: React.FC = () => {
  const scenarios = [
    {
      title: 'シナリオ1：「駅に早く着いた訪日客」',
      emoji: '🚄',
      story: [
        '東京駅に予定より30分早く到着した台湾からの観光客。',
        '次の新幹線まで時間があるので、何かしたいと思っている。',
        '',
        '駅ナカの案内柱に掲示されたQRコードをスキャン。',
        '「この駅で今からできること」一覧が多言語で表示される。',
      ],
      options: [
        '「10分で楽しめるカフェ」',
        '「展望スポット（無料）」',
        '「日本のお土産を探す」',
      ],
      action: '展望スポットをタップ → 該当フロアへの動線マップが表示 → チェックインQRをスキャン → 利用完了。',
      data: [
        { label: 'QRスキャン地点', value: '駅ナカ入口' },
        { label: '閲覧コンテンツ', value: '展望スポット' },
        { label: '訪問テナント・エリア', value: '6Fパノラマデッキ' },
        { label: '滞在時間', value: '約12分' },
        { label: '国籍', value: '台湾' },
      ],
    },
    {
      title: 'シナリオ2：「家族連れでのショッピング途中」',
      emoji: '👨‍👩‍👧‍👦',
      story: [
        '韓国からの家族連れが、3Fファッションフロアで買い物中。',
        '子どもが飽き始めたので、休憩できる場所を探している。',
        '',
        'フロアマップ横のQRをスキャン → 「家族で楽しめるスポット」セクションを閲覧。',
      ],
      options: [
        '「キッズスペース（4F）」',
        '「フードコート（5F）」',
        '「授乳室・休憩ラウンジ」',
      ],
      action: 'キッズスペースを選択 → 4Fへ移動 → チェックインQRをスキャン → 30分滞在。',
      data: [
        { label: 'QRスキャン地点', value: '3Fフロアマップ前' },
        { label: '閲覧コンテンツ', value: 'キッズスペース' },
        { label: '訪問エリア', value: '4Fキッズスペース' },
        { label: '滞在時間', value: '約30分' },
        { label: '国籍', value: '韓国' },
        { label: 'フロア間移動', value: '3F → 4F' },
      ],
    },
  ]

  return (
    <Section background="gradient" id="scenarios">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
          駅到着〜館内回遊〜テナント利用までの<br />
          "1本の線"が見えてきます。
        </h2>
        <p className="text-xl text-gray-600">
          実際の利用シーンをイメージしてみてください。
        </p>
      </div>

      <div className="space-y-12">
        {scenarios.map((scenario, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-navy-800 to-navy-700 text-white p-6">
              <div className="flex items-center gap-4">
                <span className="text-5xl">{scenario.emoji}</span>
                <h3 className="text-2xl md:text-3xl font-bold">{scenario.title}</h3>
              </div>
            </div>

            <div className="p-8 md:p-10">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left: Story flow */}
                <div>
                  <h4 className="text-xl font-bold text-navy-900 mb-4">利用の流れ</h4>
                  <div className="space-y-3 mb-6">
                    {scenario.story.map((line, i) => (
                      <p key={i} className="text-gray-700 leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mb-6">
                    <div className="space-y-2">
                      {scenario.options.map((option, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-gray-800">{option}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-4">
                    <p className="text-gray-800 leading-relaxed">{scenario.action}</p>
                  </div>
                </div>

                {/* Right: Data collected */}
                <div>
                  <h4 className="text-xl font-bold text-navy-900 mb-4 flex items-center gap-2">
                    <span>📊</span>
                    このとき、以下のデータが蓄積されます
                  </h4>
                  <div className="space-y-3">
                    {scenario.data.map((item, i) => (
                      <div
                        key={i}
                        className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                      >
                        <div className="text-sm text-gray-500 mb-1">{item.label}</div>
                        <div className="text-lg font-semibold text-navy-900">{item.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-8 max-w-3xl mx-auto">
          <p className="text-xl md:text-2xl font-bold leading-relaxed">
            このように、訪日客の「困りごと」「スキマ時間」が、<br />
            館内回遊とデータに変わります。
          </p>
        </div>
      </div>
    </Section>
  )
}
