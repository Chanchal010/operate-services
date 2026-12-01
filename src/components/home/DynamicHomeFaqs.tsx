'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { generateCityHubFaqs } from '@/lib/locationFaqHelper';

export function DynamicHomeFaqs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = generateCityHubFaqs('Kolkata & West Bengal', 'West Bengal');

  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC]" aria-labelledby="home-faqs-heading">
      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00558C]">
            Statutory &amp; Operations FAQs
          </p>
          <h2 id="home-faqs-heading" className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#001C36]">
            Frequently Asked Questions — West Bengal &amp; Pan-India Hub
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            CLRA Form-VI licensing, WB Zone A/B minimum wages, EPF/ESIC audit compliance, and rapid B2B mobilization.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`bg-white rounded-2xl border overflow-hidden transition-all ${
                  isOpen ? 'border-[#00558C] shadow-md' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-[#001C36] text-sm sm:text-base cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 bg-[#001C36] text-[#F09200]' : 'bg-slate-100 text-[#00558C]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
