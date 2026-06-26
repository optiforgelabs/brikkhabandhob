"use client";
import { useState } from "react";

import svgPaths from "@/public/V7/svgpaths";

const contactInfo = [
  {
    iconPath: svgPaths.p13e73800,
    iconW: 20,
    iconH: 16,
    viewBox: "0 0 20 16",
    text: "hello@brikkhobandhob.org",
  },
  {
    iconPath: svgPaths.p143e1930,
    iconW: 18,
    iconH: 18,
    viewBox: "0 0 18 18",
    text: "+880 123 456 789",
  },
  {
    iconPath: svgPaths.p2b729200,
    iconW: 18,
    iconH: 20,
    viewBox: "0 0 18 20",
    text: "fb.com/brikkhobandhob",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ firstName: "", lastName: "", email: "", message: "" });
  };

  return (
    <div id="contact" className="bg-[#fbf9f2] py-12 md:py-[80px] px-4 md:px-8 w-full">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-3 items-center mb-8 md:mb-5 text-center">
          <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[32px] md:text-[48px] leading-tight">Get in Touch</p>
          <p className="font-['Manrope',sans-serif] text-[#404943] text-[14px] md:text-[16px] leading-[24px] max-w-[564px]">Have questions or want to collaborate? We'd love to hear from you. Reach out through any of these channels.</p>
        </div>

        <div className="flex flex-col items-center gap-6 md:gap-5">
          {/* Form card */}
          <div className="bg-[#eae8e1] rounded-[24px] md:rounded-[48px] pt-8 pb-12 px-5 sm:pt-[64px] sm:pb-[104px] sm:px-[64px] w-full max-w-[800px]">
            <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[22px] md:text-[30px] leading-[36px] mb-6 md:mb-[32px]">Send us a Message</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-[24px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-[24px]">
                <input className="bg-white rounded-[12px] md:rounded-[16px] px-4 md:px-[20px] py-4 md:py-[21px] font-['Manrope',sans-serif] text-[15px] md:text-[16px] placeholder-[#6b7280] outline-none focus:ring-2 focus:ring-[#0f5238]" placeholder="First Name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
                <input className="bg-white rounded-[12px] md:rounded-[16px] px-4 md:px-[20px] py-4 md:py-[21px] font-['Manrope',sans-serif] text-[15px] md:text-[16px] placeholder-[#6b7280] outline-none focus:ring-2 focus:ring-[#0f5238]" placeholder="Last Name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
              </div>

              <input type="email" className="bg-white rounded-[12px] md:rounded-[16px] px-4 md:px-[20px] py-4 md:py-[21px] font-['Manrope',sans-serif] text-[15px] md:text-[16px] placeholder-[#6b7280] outline-none focus:ring-2 focus:ring-[#0f5238]" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

              <textarea rows={5} className="bg-white rounded-[12px] md:rounded-[16px] px-4 md:px-[20px] py-4 font-['Manrope',sans-serif] text-[15px] md:text-[16px] placeholder-[#6b7280] outline-none focus:ring-2 focus:ring-[#0f5238] resize-none" placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />

              <button type="submit" className="bg-[#0f5238] drop-shadow-[0px_2px_0px_#30312c] text-white font-['Manrope',sans-serif] text-[16px] md:text-[18px] leading-[28px] py-4 md:py-[20px] rounded-[12px] md:rounded-[16px] hover:bg-[#0d4530] transition-colors">
                {sent ? "Message Sent!" : "Send Message"}
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="flex flex-col sm:flex-row gap-5 md:gap-8 items-start sm:items-center justify-center pt-2 flex-wrap w-full max-w-[800px]">
            {contactInfo.map((item) => (
              <div key={item.text} className="flex gap-4 items-center">
                <div className="bg-[rgba(177,240,206,0.3)] flex items-center justify-center rounded-full size-11 md:size-[48px] shrink-0">
                  <svg fill="none" height={item.iconH} width={item.iconW} viewBox={item.viewBox}>
                    <path d={item.iconPath} fill="#0F5238" />
                  </svg>
                </div>
                <span className="font-['Manrope',sans-serif] text-[#1b1c18] text-[15px] md:text-[18px] leading-[28px]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
