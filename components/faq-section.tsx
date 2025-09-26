'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How long does the course last?',
    answer:
      "The bootcamp runs for 8 weeks with weekly live sessions. Each session is 2 hours long, and you'll have additional time for assignments and projects.",
  },
  {
    question: 'Do I need prior experience?',
    answer:
      'No, First Frame is completely beginner-friendly. We start from the basics and gradually build up your skills. All you need is curiosity and motivation to learn.',
  },
  {
    question: 'How are classes held?',
    answer:
      'All classes are held online via video conferencing. Sessions are recorded so you can catch up if you miss a live session. We also have a community forum for ongoing support.',
  },
  {
    question: 'What tools will I need?',
    answer:
      "We'll guide you through setting up free versions of design tools like Figma. Most tools we use have free tiers that are perfect for learning.",
  },
  {
    question: 'Will I get a certificate?',
    answer:
      "Yes! Upon successful completion of the bootcamp and final project, you'll receive a certificate of completion from First Frame.",
  },
];

export function FAQSection() {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setExpandedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section
      id='faq'
      className='py-12 md:py-26 pb-6 md:pb-13 bg-gray-50 relative overflow-hidden'
    >
      <div className='absolute inset-0'>
        <div className='absolute left-1/4 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-2/4 top-0 bottom-0 w-px bg-gray-300'></div>
        <div className='absolute left-3/4 top-0 bottom-0 w-px bg-gray-300'></div>
      </div>

      <div className='px-6 md:px-32 relative z-10'>
        <div className='max-w-4xl mx-auto'>
          {/* FAQ Title */}
          <div className='mb-12'>
            <h2 className='text-3xl font-normal text-black mb-4 leading-tight'>
              FAQ
            </h2>
          </div>

          {/* FAQ List - Full Width */}
          <div className='space-y-8'>
            {faqs.map((faq, index) => (
              <div key={index} className='border-b border-gray-400 pb-6'>
                <button
                  onClick={() => toggleItem(index)}
                  className='w-full text-left'
                >
                  <div className='flex items-center justify-between'>
                    <h3 className='text-xl font-normal text-black pr-8 flex-1'>
                      {faq.question}
                    </h3>
                    <span className='text-2xl text-black hover:text-gray-600 transition-colors flex-shrink-0'>
                      {expandedItems.includes(index) ? '−' : '+'}
                    </span>
                  </div>
                </button>

                {expandedItems.includes(index) && (
                  <div className='mt-4 text-gray-700 text-base leading-relaxed animate-in slide-in-from-top-2 duration-200'>
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
