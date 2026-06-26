"use client";
import svgPaths from "@/public/V7/svgpaths";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="hero" className="relative min-h-[600px] md:min-h-[800px] lg:min-h-[900px] flex items-center justify-center w-full pt-24 pb-16 md:pt-[189.5px] md:pb-[109.5px]">
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden">
        <img alt="" className="absolute h-full w-[104.73%] left-[-1.01%] top-[6.81%] max-w-none object-cover" src="/V7/heroBackround.png" />
      </div>

      {/* Gradient overlay — stronger on mobile so text is always readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(27,28,24,0.85)] via-[rgba(27,28,24,0.6)] to-[rgba(27,28,24,0.1)] md:from-[rgba(27,28,24,0.8)] md:to-[rgba(27,28,24,0)]" />

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] w-full px-4 md:px-8">
        <div className="flex flex-col gap-5 md:gap-8 max-w-full md:max-w-[672px]">
          {/* Heading */}
          <div className="font-['Manrope',sans-serif] text-[40px] sm:text-[56px] md:text-[72px] lg:text-[88px] text-white leading-[1.2] font-normal">
            <p className="mb-0">Plant Trees,</p>
            <p className="text-[#b1f0ce]">Save Future</p>
          </div>

          {/* Subtext */}
          <p className="font-['Manrope',sans-serif] font-medium text-[15px] sm:text-[17px] md:text-[20px] text-white leading-[1.6] max-w-[540px]">We are a community-driven initiative dedicated to restoring our planet's lungs. Join thousands of volunteers in our mission to green the world, one sapling at a time.</p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start pb-4 md:pb-[32px] pt-2 md:pt-[16px]">
            <button onClick={() => scrollTo("get-involved")} className="bg-[#0f5238] flex gap-2 items-center px-6 md:px-[32px] py-4 md:py-[18px] rounded-[12px] hover:bg-[#0d4530] transition-colors w-full sm:w-auto justify-center sm:justify-start">
              <span className="font-['Manrope',sans-serif] text-[15px] md:text-[16px] text-white leading-[24px]">Become a Member</span>
              <svg className="size-4" fill="none" viewBox="0 0 16 16">
                <path d={svgPaths.p1a406200} fill="white" />
              </svg>
            </button>

            <button onClick={() => scrollTo("events")} className="backdrop-blur-[2px] bg-[rgba(255,255,255,0.05)] border-2 border-[rgba(255,255,255,0.3)] px-6 md:px-[34px] py-4 md:py-[18px] rounded-[12px] hover:bg-[rgba(255,255,255,0.1)] transition-colors w-full sm:w-auto">
              <span className="font-['Manrope',sans-serif] text-[15px] md:text-[16px] text-white leading-[24px]">View Events</span>
            </button>
          </div>

          {/* Stats */}

          <div className="grid grid-cols-3 gap-4 md:gap-[32px] pt-5 md:pt-[33px] border-t border-[rgba(255,255,255,0.2)]">
            <div>
              <p className="font-['Manrope',sans-serif] text-[24px] sm:text-[30px] md:text-[36px] text-white leading-tight">10,000+</p>
              <p className="font-['Manrope',sans-serif] text-[10px] sm:text-[11px] md:text-[14px] text-[#b1f0ce] tracking-[1px] md:tracking-[1.4px] uppercase leading-[20px]">TREES PLANTED</p>
            </div>
            <div>
              <p className="font-['Manrope',sans-serif] text-[24px] sm:text-[30px] md:text-[36px] text-white leading-tight">500+</p>
              <p className="font-['Manrope',sans-serif] text-[10px] sm:text-[11px] md:text-[14px] text-[#b1f0ce] tracking-[1px] md:tracking-[1.4px] uppercase leading-[20px]">VOLUNTEERS</p>
            </div>
            <div>
              <p className="font-['Manrope',sans-serif] text-[24px] sm:text-[30px] md:text-[36px] text-white leading-tight">20+</p>
              <p className="font-['Manrope',sans-serif] text-[10px] sm:text-[11px] md:text-[14px] text-[#b1f0ce] tracking-[1px] md:tracking-[1.4px] uppercase leading-[20px]">AREAS COVERED</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
