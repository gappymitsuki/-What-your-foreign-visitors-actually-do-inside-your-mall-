import React from 'react'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 text-white py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-orange-500">Gappy</h3>
            <p className="text-gray-400 leading-relaxed">
              訪日客の館内行動を見える化し、<br />
              テナント送客とキャンペーン効果を<br />
              データで支援します。
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">サービス</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#solution" className="hover:text-orange-500 transition-colors">
                  ソリューション概要
                </a>
              </li>
              <li>
                <a href="#dashboard" className="hover:text-orange-500 transition-colors">
                  ダッシュボード
                </a>
              </li>
              <li>
                <a href="#poc" className="hover:text-orange-500 transition-colors">
                  PoCについて
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-orange-500 transition-colors">
                  よくある質問
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">お問い合わせ</h4>
            <p className="text-gray-400 mb-4">
              サービスに関するご質問・ご相談は<br />
              お気軽にお問い合わせください。
            </p>
            <div className="flex gap-4">
              <a
                href="mailto:info@gappy.com"
                className="text-orange-500 hover:text-orange-400 transition-colors"
              >
                📧 お問い合わせ
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2024 Gappy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
