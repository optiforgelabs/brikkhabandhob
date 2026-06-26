"use client";
import { useState } from "react";

import svgPaths from "@/public/V7/svgpaths";

const faqs = [
  {
    q: "What is Brikkhobandhob?",
    a: "Brikkhobandhob is an environmental conservation organization focused on tree plantation, environmental awareness, and community clean-up activities to protect nature and promote a greener future.",
  },
  {
    q: "How can I join Brikkhobandhob?",
    a: "You can join by filling out our membership form on the website or by attending one of our upcoming events. We welcome volunteers of all backgrounds and skill levels.",
  },
  {
    q: "Do I need experience to become a volunteer?",
    a: "No experience is needed. We provide all necessary training and tools. All you need is enthusiasm and a commitment to making a positive environmental impact.",
  },
  {
    q: "Is Brikkhobandhob a registered NGO?",
    a: "Yes, Brikkhobandhob is a registered non-governmental organization operating under the laws of Bangladesh, dedicated to environmental conservation and community development.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div id="faq" className="bg-[#f5f4ed] py-12 md:py-[80px] w-full">
      <div className="max-w-[896px] mx-auto px-4 md:px-8">
        <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[28px] md:text-[36px] leading-tight text-center mb-10 md:mb-[64px]">Frequently Asked Questions</p>

        <div className="flex flex-col gap-3 md:gap-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-[#fbf9f2] border border-[#bfc9c1] rounded-[12px] md:rounded-[16px] overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-4 md:p-[24px] text-left gap-4">
                <span className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[16px] md:text-[18px] leading-[28px]">{faq.q}</span>
                <svg fill="none" height={7.4} width={12} viewBox="0 0 12 7.4" className={`shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}>
                  <path d={svgPaths.p1adfde00} fill="#1B1C18" />
                </svg>
              </button>

              {open === i && (
                <div className="px-4 md:px-[24px] pb-4 md:pb-[24px]">
                  <p className="font-['Manrope',sans-serif] text-[#404943] text-[14px] md:text-[16px] leading-[24px]">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
