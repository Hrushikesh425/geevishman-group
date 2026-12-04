"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/data";

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[#E5EBF3] rounded-[24px] border border-[#E2E9F2] bg-white px-5 shadow-[0_8px_28px_rgba(15,43,75,0.05)] sm:px-7">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button id={`faq-trigger-${index}`} type="button" className="flex w-full items-center justify-between gap-5 py-5 text-left" aria-expanded={open} aria-controls={`faq-panel-${index}`} onClick={() => setOpenIndex(open ? null : index)}>
              <span className="text-sm font-bold leading-6 text-[#102A43] sm:text-[15px]">{item.question}</span>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${open ? "bg-[#0B3D91] text-white" : "bg-[#F0F5FD] text-[#0B3D91]"}`}><ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" /></span>
            </button>
            <div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-trigger-${index}`} className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden"><p className="max-w-[850px] pb-5 pr-10 text-sm leading-7 text-[#52677D]">{item.answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
