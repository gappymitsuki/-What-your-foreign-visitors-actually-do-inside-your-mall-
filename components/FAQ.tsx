import React from 'react'
import { Section } from './Section'

export const FAQ: React.FC = () => {
  const faqs = [
    {
      question: 'テナント側の協力はどの程度必要ですか？',
      answer:
        '基本的には、テナント情報（営業時間 / メニュー / 多言語紹介文）の提供と、店頭へのチェックイン用QRコード設置のみです。テナント側の特別なシステム導入は不要です。希望があれば、テナント別の送客レポートも共有できます。',
    },
    {
      question: '既存の館内アプリやデジタルサイネージと併用できますか？',
      answer:
        'はい、併用可能です。GappyはQRコードベースのため、既存の案内アプリ・サイネージ・Webサイトと干渉せずに導入できます。むしろ、既存施策との相乗効果を測定する材料にもなります。',
    },
    {
      question: '個人情報の扱いはどうなっていますか？',
      answer:
        'Gappyでは、個人を特定する情報（氏名・メールアドレスなど）は取得していません。行動データは統計情報として集計・分析され、個人のプライバシーに配慮した設計になっています。GDPR・個人情報保護法に準拠しています。',
    },
    {
      question: 'QR設置場所やデザインの提案もしてもらえますか？',
      answer:
        'はい。PoC開始前に、館内動線を踏まえた最適な設置場所のご提案や、館内デザインに馴染むQRコードのデザインカスタマイズも対応可能です。',
    },
    {
      question: 'PoCの費用感や期間はどのくらいですか？',
      answer:
        '規模や対象エリアによって異なりますが、1フロア・2〜3ヶ月のPoCで、初期費用＋月額費用の形が一般的です。詳細は個別にお見積もりいたしますので、お気軽にご相談ください。',
    },
    {
      question: 'データの更新頻度はどのくらいですか？',
      answer:
        'ダッシュボードは日次で更新されます。リアルタイム性が必要な場合は、時間単位での更新にも対応可能です。',
    },
    {
      question: '多言語対応はどの言語まで可能ですか？',
      answer:
        '英語・中国語（簡体字 / 繁体字）・韓国語・タイ語など、主要なインバウンド言語に対応しています。その他の言語についてもご相談ください。',
    },
  ]

  return (
    <Section background="gradient" id="faq">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-12 text-center">
          よくあるご質問
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300"
            >
              <summary className="cursor-pointer p-6 font-bold text-lg text-navy-900 flex items-center justify-between list-none">
                <span className="flex items-start gap-4">
                  <span className="text-orange-500 flex-shrink-0">Q.</span>
                  <span className="flex-1">{faq.question}</span>
                </span>
                <svg
                  className="w-6 h-6 text-orange-500 transform transition-transform group-open:rotate-180 flex-shrink-0"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M19 9l-7 7-7-7"></path>
                </svg>
              </summary>
              <div className="px-6 pb-6">
                <div className="flex items-start gap-4 pt-4 border-t border-gray-200">
                  <span className="text-blue-500 font-bold flex-shrink-0">A.</span>
                  <p className="text-gray-700 leading-relaxed flex-1">{faq.answer}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
