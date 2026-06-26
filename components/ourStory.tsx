"use client";
import Image from "next/image";
import svgPaths from "@/public/V7/svgpaths";

// import imgEnvironmentalCare from "../../imports/V7/bdd7271066a9a80c9c23d952fe6488402b463f5d.png";

const features = [
  {
    bg: "#a0f4c8",
    iconPath: svgPaths.p3e801e80,
    iconFill: "#0F5238",
    iconW: 22,
    iconH: 15,
    viewBox: "0 0 22 15",
    title: "Our Vision",
    text: "To create a world where humanity thrives in perfect harmony with a restored, lush green ecosystem.",
  },
  {
    bg: "#ffdbc9",
    iconPath: svgPaths.p399f9f00,
    iconFill: "#763502",
    iconW: 15,
    iconH: 17,
    viewBox: "0 0 15 17",
    title: "Our Mission",
    text: "Empowering local communities to take ownership of their environment through education and direct action.",
  },
];

export default function OurStory() {
  return (
    <div id="who-we-are" className="bg-[#fbf9f2] w-full">
      <div className="px-4 md:px-8 py-12 md:py-[80px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-[96px] items-center max-w-[1280px] mx-auto">
          {/* Image — shown first on mobile, second on desktop */}
          <div className="relative order-1 md:order-none">
            <div className="absolute bg-[rgba(177,240,206,0.2)] blur-[32px] rounded-full w-32 h-32 md:size-[192px] top-[-24px] md:top-[-48px] left-[-24px] md:left-[-48px]" />
            <div className="aspect-[4/3] md:aspect-[4/5] rounded-[16px] md:rounded-[24px] shadow-[0px_15px_40px_-10px_rgba(0,0,0,0.2)] md:shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] overflow-hidden">
              <Image alt="Environmental care" className="w-full h-full object-cover" src="/V7/ourStroyBg1.png" width={500} height={600} />{" "}
            </div>
          </div>

          {/* Text */}
          <div className="flex flex-col gap-4 order-2 md:order-none">
            <p className="font-['Manrope',sans-serif] text-[#0f5238] text-[13px] md:text-[16px] tracking-[3.2px] uppercase leading-[24px]">OUR STORY</p>
            <div className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[32px] sm:text-[40px] md:text-[48px] leading-tight">
              <p className="mb-0">Nurturing Nature for</p>
              <p>Generations</p>
            </div>
            <p className="font-['Manrope',sans-serif] text-[#404943] text-[15px] md:text-[16px] leading-[24px] pt-2 md:pt-[16px]">Brikkhobandhob is a grassroots environmental organization dedicated to preserving biodiversity and promoting sustainable living in Bangladesh. Since 2012, we have been working hand-in-hand with local communities to create a greener, healthier planet.</p>

            <div className="flex flex-col gap-6 md:gap-[32px] pt-4 md:pt-[32px]">
              {features.map((item) => (
                <div key={item.title} className="flex gap-4 md:gap-[24px] items-start">
                  <div className="flex items-center justify-center rounded-[12px] md:rounded-[16px] size-12 md:size-[64px] shrink-0" style={{ background: item.bg }}>
                    <svg fill="none" height={item.iconH} width={item.iconW} viewBox={item.viewBox}>
                      <path d={item.iconPath} fill={item.iconFill} />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1 md:gap-[8px]">
                    <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[18px] md:text-[20px] leading-[28px]">{item.title}</p>
                    <p className="font-['Manrope',sans-serif] text-[#404943] text-[14px] md:text-[16px] leading-[24px]">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
