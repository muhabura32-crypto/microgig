import { Metadata } from 'next';
import { FAQ_SCHEMA } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'FAQ - Frequently Asked Questions | AfriGig',
  description: 'Find answers to common questions about AfriGig - how to earn money, withdraw funds, available countries, and more.',
  keywords: ['FAQ', 'frequently asked questions', 'help', 'support', 'how to earn money', 'AfriGig help'],
};

const faqCategories = [
  {
    name: 'Getting Started',
    questions: [
      {
        q: 'How do I start earning money on AfriGig?',
        a: 'Simply create a free account, complete your profile, browse available tasks, and start completing them. Once you earn enough, you can withdraw to your Mobile Money or Bank Account.',
      },
      {
        q: 'Is AfriGig free to join?',
        a: 'Yes! AfriGig is completely free to join. There are no registration fees or hidden costs.',
      },
      {
        q: 'What countries does AfriGig support?',
        a: 'We currently support Nigeria, Kenya, Ghana, South Africa, Rwanda, Uganda, Tanzania, and more African countries. We are constantly expanding to new regions.',
      },
    ],
  },
  {
    name: 'Earning & Tasks',
    questions: [
      {
        q: 'What types of tasks can I do?',
        a: 'You can complete surveys, install apps, watch videos, sign up for websites, complete social media tasks, write reviews, do data entry work, and participate in AI training tasks.',
      },
      {
        q: 'How much can I earn?',
        a: 'Earnings vary based on task complexity. Simple tasks pay $0.10-$1, while specialized tasks like AI labeling can pay $5-$50+. Top earners make $500+ monthly.',
      },
      {
        q: 'How do I get paid for completed tasks?',
        a: 'Most tasks credit automatically once completed and verified. For manual tasks, you submit proof and requesters approve within 24-72 hours.',
      },
    ],
  },
  {
    name: 'Withdrawals & Payments',
    questions: [
      {
        q: 'What is the minimum withdrawal amount?',
        a: '$1 for Mobile Money (MTN, Airtel, M-Pesa), $5 for Bank Transfer, and $10 for Crypto.',
      },
      {
        q: 'How long do withdrawals take?',
        a: 'Mobile Money withdrawals are usually instant or within 24 hours. Bank transfers take 1-3 business days.',
      },
      {
        q: 'What payment methods are available?',
        a: 'We support MTN Mobile Money, Airtel Money, M-Pesa, Bank Transfers (Nigeria, Kenya, Ghana, South Africa), PayPal, and USDT.',
      },
    ],
  },
  {
    name: 'Account & Security',
    questions: [
      {
        q: 'Is my information secure?',
        a: 'Yes, we use bank-level encryption to protect your data. We never share your personal information with third parties.',
      },
      {
        q: 'Can I have multiple accounts?',
        a: 'No, we allow only one account per person. Multiple accounts will be banned and earnings forfeited.',
      },
      {
        q: 'How do I contact support?',
        a: 'You can reach our support team via email at support@afrigig.com or through the live chat on our platform.',
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100">
        {/* Hero */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-emerald-100 max-w-2xl">
              Find answers to common questions about earning money on AfriGig.
            </p>
          </div>
        </div>

        {/* FAQ Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {faqCategories.map((category, catIndex) => (
              <div key={catIndex} className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                    {catIndex + 1}
                  </span>
                  {category.name}
                </h2>
                <div className="space-y-4">
                  {category.questions.map((item, qIndex) => (
                    <details
                      key={qIndex}
                      className="group bg-white rounded-xl overflow-hidden shadow-sm"
                    >
                      <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                        <span className="font-semibold text-gray-900 pr-4">{item.q}</span>
                        <span className="w-6 h-6 flex-shrink-0 text-emerald-500 transform transition-transform group-open:rotate-180">
                          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </summary>
                      <div className="px-6 pb-6 text-gray-600">
                        {item.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}

            {/* Contact CTA */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-8 text-white text-center mt-12">
              <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
              <p className="text-emerald-100 mb-6">
                Our support team is here to help you 24/7.
              </p>
              <a
                href="mailto:support@afrigig.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-colors"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
