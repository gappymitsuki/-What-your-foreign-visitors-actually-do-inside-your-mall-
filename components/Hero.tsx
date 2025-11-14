import React from 'react'
import { Button } from './Button'

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              訪日客が館内で<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                "何をしているか"
              </span>まで見える、<br />
              回遊データダッシュボード。
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 font-medium">
              インバウンドの"館内行動"を、<br />
              テナント送客とキャンペーン企画に変える。
            </p>

            <div className="space-y-4 text-lg text-gray-300">
              <p>
                QRコード×多言語レコメンドで、館内の"今できること"を訪日客へ案内。
              </p>
              <p>
                スキャンから訪問・体験利用までの一連の行動をデータ化し、<br />
                テナント向け提案・館内施策の根拠として活用できます。
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="primary">
                サービスの詳細資料を請求する
              </Button>
              <Button variant="secondary">
                館内PoCの相談をする
              </Button>
            </div>
          </div>

          {/* Right: Dashboard visualization */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl">
              <div className="space-y-4">
                {/* Dashboard header */}
                <div className="flex items-center justify-between border-b border-white/20 pb-4">
                  <h3 className="text-lg font-bold">館内回遊ダッシュボード</h3>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  </div>
                </div>

                {/* Mock dashboard content */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-2">総スキャン数</div>
                    <div className="text-3xl font-bold">2,847</div>
                    <div className="text-sm text-green-400 mt-1">↑ 23.5%</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-2">テナント訪問</div>
                    <div className="text-3xl font-bold">1,234</div>
                    <div className="text-sm text-green-400 mt-1">↑ 18.2%</div>
                  </div>
                </div>

                {/* Mock chart */}
                <div className="bg-white/5 rounded-lg p-4 h-40 flex items-end justify-between gap-2">
                  {[65, 85, 45, 95, 75, 88, 92].map((height, i) => (
                    <div
                      key={i}
                      className="bg-gradient-to-t from-orange-500 to-orange-400 rounded-t flex-1 transition-all hover:opacity-80"
                      style={{ height: `${height}%` }}
                    ></div>
                  ))}
                </div>

                {/* Mock map */}
                <div className="bg-white/5 rounded-lg p-4 h-32 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl opacity-20">🗺️</div>
                  </div>
                  <div className="absolute top-8 left-8 w-3 h-3 rounded-full bg-orange-500 animate-pulse"></div>
                  <div className="absolute top-16 right-12 w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>
                  <div className="absolute bottom-8 left-20 w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
