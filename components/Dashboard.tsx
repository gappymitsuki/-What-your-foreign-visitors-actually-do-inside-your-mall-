import React from 'react'
import { Section } from './Section'

export const Dashboard: React.FC = () => {
  return (
    <Section background="white" id="dashboard">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-6">
          フロア別・テナント別・時間帯別に、<br />
          "インバウンド回遊"を俯瞰できます。
        </h2>
        <p className="text-xl text-gray-600">
          Gappyのダッシュボードは、非エンジニアでも直感的に操作・分析できる設計です。
        </p>
      </div>

      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-6 md:p-8 shadow-2xl mb-12">
        {/* Filter bar */}
        <div className="bg-white rounded-lg p-4 mb-6 shadow-md">
          <div className="flex flex-wrap gap-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700">
              <option>期間: 過去30日</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700">
              <option>国籍: 全て</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700">
              <option>フロア: 全て</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700">
              <option>カテゴリ: 全て</option>
            </select>
          </div>
        </div>

        {/* Dashboard grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Top-left: Time chart */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h4 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
              <span className="text-xl">📊</span>
              時間帯別のQRスキャン数
            </h4>
            <div className="h-48 flex items-end justify-between gap-2">
              {[42, 65, 85, 95, 88, 92, 78, 65, 55, 48, 38, 32].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t hover:opacity-80 transition-opacity"
                    style={{ height: `${height}%` }}
                  ></div>
                  <div className="text-xs text-gray-500">{i + 9}時</div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-4">
              何時に、館内のどのエリアで訪日客が情報を探しているかを可視化。
            </p>
          </div>

          {/* Top-right: Heatmap */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h4 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
              <span className="text-xl">🗺️</span>
              館内マップ（ヒートマップ）
            </h4>
            <div className="h-48 bg-gray-100 rounded-lg relative overflow-hidden">
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-1 p-2">
                {[
                  'bg-red-400',
                  'bg-orange-300',
                  'bg-yellow-200',
                  'bg-green-200',
                  'bg-red-500',
                  'bg-orange-400',
                  'bg-yellow-200',
                  'bg-green-300',
                  'bg-blue-200',
                ].map((color, i) => (
                  <div
                    key={i}
                    className={`${color} rounded opacity-60 hover:opacity-90 transition-opacity flex items-center justify-center text-xs font-bold text-gray-700`}
                  >
                    {i + 1}F
                  </div>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              人の動き・ホットスポットを色で視覚化。「思ったより回遊されていないエリア」が一目で分かります。
            </p>
          </div>

          {/* Bottom-left: Category ranking */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h4 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
              <span className="text-xl">🏆</span>
              テナントカテゴリ別ランキング
            </h4>
            <div className="space-y-3">
              {[
                { name: 'カフェ・飲食', views: 1247, visits: 892, color: 'bg-orange-500' },
                { name: '体験・ワークショップ', views: 983, visits: 654, color: 'bg-blue-500' },
                { name: 'ショッピング', views: 876, visits: 445, color: 'bg-green-500' },
                { name: 'サービス', views: 654, visits: 389, color: 'bg-purple-500' },
              ].map((category, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-navy-900">{category.name}</div>
                    <div className={`h-2 ${category.color} rounded-full mt-1`} style={{ width: `${(category.visits / 1000) * 100}%` }}></div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">送客数</div>
                    <div className="text-sm font-bold">{category.visits}</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-4">
              テナントミックス見直しの材料になります。
            </p>
          </div>

          {/* Bottom-right: Campaign comparison */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h4 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
              <span className="text-xl">📈</span>
              キャンペーン前後の比較
            </h4>
            <div className="space-y-4">
              {[
                { label: '実施前', value: 542, color: 'bg-gray-400' },
                { label: '実施中', value: 892, color: 'bg-orange-500' },
                { label: '実施後', value: 734, color: 'bg-blue-500' },
              ].map((period, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-navy-900">{period.label}</span>
                    <span className="text-lg font-bold">{period.value}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className={`${period.color} h-4 rounded-full transition-all duration-500`}
                      style={{ width: `${(period.value / 1000) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
              <div className="bg-green-50 border-l-4 border-green-500 rounded p-3 mt-4">
                <div className="text-sm font-bold text-green-700">効果: +64.6%</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              施策の効果を定量的に振り返れます。
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
