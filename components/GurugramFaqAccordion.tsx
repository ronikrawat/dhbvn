'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { GURUGRAM_FAQS } from '@/lib/gurugram-faqs';

function renderWithHelplineLinks(text: string) {
  const parts = text.split(/(1800-180-4334|\b1912\b)/g);
  return parts.map((part, idx) => {
    if (part === '1912') {
      return (
        <a
          key={idx}
          href="tel:1912"
          className="text-primary-400 hover:text-primary-300 underline font-mono"
        >
          1912
        </a>
      );
    }
    if (part === '1800-180-4334') {
      return (
        <a
          key={idx}
          href="tel:18001804334"
          className="text-primary-400 hover:text-primary-300 underline font-mono"
        >
          1800-180-4334
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function GurugramFaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(GURUGRAM_FAQS[0].id);

  return (
    <section
      aria-labelledby="gurugram-faq-heading"
      className="mt-12 pt-8 border-t border-neutral-800"
    >
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-1.5">
          <HelpCircle className="w-4 h-4 text-primary-400 shrink-0" />
          <h2
            id="gurugram-faq-heading"
            className="text-lg sm:text-xl font-display font-semibold text-foreground"
          >
            Frequently Asked Questions About Power Cuts in Gurugram
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
          Find out why electricity may be interrupted, when supply is expected to return and how to check the latest DHBVN outage information in your area.
        </p>
      </div>

      <div className="divide-y divide-neutral-800/80 rounded-sm border border-neutral-800 bg-neutral-900/35">
        {GURUGRAM_FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          const buttonId = `faq-btn-${faq.id}`;
          const panelId = `faq-panel-${faq.id}`;

          return (
            <div key={faq.id}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 text-left hover:bg-neutral-800/35 transition-colors"
                >
                  <span className="text-sm sm:text-base font-medium text-foreground">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-primary-400' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 sm:px-5 pb-4 pt-1 space-y-2.5 text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-3xl">
                    {faq.paragraphs.map((p, i) => (
                      <p key={i}>{renderWithHelplineLinks(p)}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
