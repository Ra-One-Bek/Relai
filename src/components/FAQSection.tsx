'use client';
import React from 'react';
import { HelpCircle } from 'lucide-react';
import '../CSS/FAQSection.css';

const faqData = [
  {
    question: 'What is relai?',
    answer: 'relai is an AI-powered platform for automated reputation and risk intelligence.',
  },
  {
    question: 'How can I use relai in my compliance and risk processes?',
    answer: 'relai helps automate reputation and risk checks across onboarding, KYC, ESG monitoring, and more.',
  },
  {
    question: 'How fast is integration?',
    answer: 'Via API, integration typically takes under 1 day.',
  },
  {
    question: 'What data sources do you use?',
    answer: 'relai connects to 1000+ sources, including public registries, media, court records.',
  },
  {
    question: 'Can relai replace my DS team?',
    answer: 'relai enhances your team by automating manual analysis.',
  },
];

const FAQCard = ({ question, answer }: { question: string; answer: string }) => {
  return (
    <div className="faq-card-container w-full h-40 sm:h-44 md:h-40">
      <div className="faq-card-rotator">
        {/* Front Side */}
        <div className="faq-card-front border border-blue-400 bg-gradient-to-br from-slate-900/50 to-slate-800/50 text-white p-6 flex flex-col justify-center items-center shadow-md">
          <HelpCircle className="w-8 h-8 mb-4 text-blue-500" />
          <h3 className="text-lg font-semibold text-center">{question}</h3>
        </div>

        {/* Back Side */}
        <div className="faq-card-back border border-blue-400 bg-gradient-to-br from-slate-900 to-slate-800 text-slate-200 p-6 flex flex-col justify-center items-center shadow-md">
          <p className="text-center text-sm">{answer}</p>
        </div>
      </div>
    </div>
  );
};

const FAQSection = ({ scrollToSection }: { scrollToSection: (sectionId: string) => void }) => {
  return (
    <section id="faq" className="pt-[130px] px-6 text-black min-h-screen bg-slate-950/20">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 text-white">Frequently Asked Questions</h2>
        <p className="text-gray-200 text-lg">
          Answers to the most popular questions about the relai reputation scoring system
        </p>
      </div>

      <div className="space-y-10 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {faqData.slice(0, 3).map((faq, index) => (
            <FAQCard key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 justify-center">
          {faqData.slice(3).map((faq, index) => (
            <FAQCard key={index + 3} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>

      <div className="text-center mt-16">
        <p className="text-gray-200 mb-4">Didn't find the answer to your question?</p>
        <button
          onClick={() => scrollToSection('contact')}
          className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-all"
        >
          Contact us
        </button>
      </div>
    </section>
  );
};

export default FAQSection;
