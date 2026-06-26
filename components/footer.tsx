"use client";
import svgPaths from "@/public/V7/svgpaths";
import { useState } from "react";

const quickLinks = ["Our Mission", "Past Events", "Impact Reports", "Donate Now"];
const resources = ["Volunteer Portal", "Privacy Policy", "Terms of Service", "Media Assets"];

const socialIcons = [
  { iconPath: svgPaths.pf778600, label: "Facebook" },
  { iconPath: svgPaths.p12cee600, label: "Instagram" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#0f5238] pt-12 pb-8 md:pt-[96px] md:pb-[48px] w-full">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        {/* Top grid — stacks on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-[64px] mb-10 md:mb-[80px]">
          {/* Brand — full width on mobile */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4 md:gap-[24px]">
            <div className="flex gap-2 items-center">
              <div className="rounded-full size-10 md:size-[50px] overflow-hidden">
                <img alt="logo" className="size-full object-cover" src="/V7/siteLogo1.png" />
              </div>
              <span className="font-['Newsreader',sans-serif] text-white text-[22px] md:text-[30px] leading-tight tracking-[-0.75px]">বৃক্ষবান্ধব</span>
            </div>
            <p className="font-['Manrope',sans-serif] text-[rgba(177,240,206,0.8)] text-[14px] md:text-[16px] leading-[24px]">Growing a greener future together since 2018. Join our mission to reforest the heart of our community.</p>
            <div className="flex gap-3 md:gap-4">
              {socialIcons.map((icon) => (
                <button key={icon.label} aria-label={icon.label} className="border border-[rgba(177,240,206,0.3)] rounded-full size-9 md:size-[40px] flex items-center justify-center hover:bg-[rgba(177,240,206,0.1)] transition-colors">
                  <svg fill="none" height={18} width={18} viewBox="0 0 20 20">
                    <path d={icon.iconPath} fill="white" />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4 md:gap-[32px]">
            <p className="font-['Manrope',sans-serif] text-[#b1f0ce] text-[12px] md:text-[14px] tracking-[1.4px] uppercase leading-[20px]">QUICK LINKS</p>
            <div className="flex flex-col gap-3 md:gap-4">
              {quickLinks.map((item) => (
                <p key={item} className="font-['Manrope',sans-serif] text-white text-[14px] md:text-[16px] leading-[24px] cursor-pointer hover:text-[#b1f0ce] transition-colors">
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-4 md:gap-[32px]">
            <p className="font-['Manrope',sans-serif] text-[#b1f0ce] text-[12px] md:text-[14px] tracking-[1.4px] uppercase leading-[20px]">RESOURCES</p>
            <div className="flex flex-col gap-3 md:gap-4">
              {resources.map((item) => (
                <p key={item} className="font-['Manrope',sans-serif] text-white text-[14px] md:text-[16px] leading-[24px] cursor-pointer hover:text-[#b1f0ce] transition-colors">
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Newsletter — full width on mobile */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4 md:gap-[24px]">
            <p className="font-['Manrope',sans-serif] text-[#b1f0ce] text-[12px] md:text-[14px] tracking-[1.4px] uppercase leading-[20px]">NEWSLETTER</p>
            <p className="font-['Manrope',sans-serif] text-[rgba(177,240,206,0.8)] text-[13px] md:text-[14px] leading-[20px]">Stay updated with our latest planting drives and environmental news.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 bg-[#0e5138] rounded-[10px] md:rounded-[12px] px-3 py-3 font-['Manrope',sans-serif] text-[14px] md:text-[16px] text-[rgba(255,255,255,0.4)] placeholder-[rgba(255,255,255,0.4)] outline-none focus:ring-1 focus:ring-[#b1f0ce]" />
              <button onClick={() => setEmail("")} className="bg-[#b1f0ce] rounded-[10px] md:rounded-[12px] p-3 hover:bg-[#9de8bf] transition-colors shrink-0">
                <svg fill="none" height={16} width={19} viewBox="0 0 19 16">
                  <path d={svgPaths.pb36e280} fill="#002114" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 md:pt-[49px] border-t border-[rgba(177,240,206,0.1)]">
          <p className="font-['Manrope',sans-serif] text-[rgba(177,240,206,0.6)] text-[12px] md:text-[14px] leading-[20px] text-center md:text-left">© 2024 Brikkhobandhob NGO. Growing a greener future together.</p>
        </div>
      </div>
    </footer>
  );
}
