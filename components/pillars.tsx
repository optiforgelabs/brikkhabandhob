"use client";
import svgPaths from "@/public/V7/svgpaths";

const pillars = [
  {
    bg: "#0f5238",
    iconPath: svgPaths.p26e91080,
    iconFill: "white",
    iconW: 18,
    iconH: 20,
    viewBox: "0 0 18 20",
    title: "Tree Plantation",
    desc: "Massive reforestation campaigns focusing on native species to restore local biodiversity and fight climate change.",
    items: ["10k+ trees annually", "Native species focus"],
    itemColor: "#0F5238",
  },
  {
    bg: "#0e6c4a",
    iconPath: svgPaths.p12092b00,
    iconFill: "white",
    iconW: 20,
    iconH: 16,
    viewBox: "0 0 20 16",
    title: "Awareness Programs",
    desc: "Educational seminars and campaigns designed to sensitize urban populations about plastic pollution and sustainability.",
    items: ["School Outreach", "Digital Campaigns"],
    itemColor: "#0E6C4A",
  },
  {
    bg: "#944c1a",
    iconPath: svgPaths.p14f6a6c0,
    iconFill: "white",
    iconW: 18,
    iconH: 22,
    viewBox: "0 0 18 22",
    title: "Clean-Up Drives",
    desc: "Direct physical action to remove waste from parks, riversides, and community spaces across the country.",
    items: ["Zero-Waste goal", "River Protection"],
    itemColor: "#944C1A",
  },
];

export default function ProjectsSection() {
  return (
    <div id="projects" className="bg-[rgba(177,240,206,0.2)] py-12 md:py-[80px] w-full">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-3 md:gap-4 items-center mb-10 md:mb-[80px] max-w-[768px] mx-auto text-center">
          <p className="font-['Manrope',sans-serif] text-[#0f5238] text-[13px] md:text-[16px] tracking-[3.2px] uppercase leading-[24px]">WHAT WE DO</p>
          <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[28px] sm:text-[36px] md:text-[48px] leading-tight">Our Core Strategic Pillars</p>
          <p className="font-['Manrope',sans-serif] text-[#404943] text-[14px] md:text-[16px] leading-[24px]">We take a holistic approach to environmentalism, combining physical restoration with systemic awareness.</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-[32px]">
          {pillars.map((p) => (
            <div key={p.title} className="backdrop-blur-[4px] bg-[rgba(255,255,255,0.4)] border border-[rgba(255,255,255,0.5)] rounded-[28px] md:rounded-[40px] p-6 md:p-[41px] flex flex-col gap-3 md:gap-4">
              <div className="flex items-center justify-center rounded-[12px] md:rounded-[16px] size-12 md:size-[56px]" style={{ background: p.bg }}>
                <svg fill="none" height={p.iconH} width={p.iconW} viewBox={p.viewBox}>
                  <path d={p.iconPath} fill={p.iconFill} />
                </svg>
              </div>

              <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[20px] md:text-[24px] leading-[32px] pt-2 md:pt-[16px]">{p.title}</p>
              <p className="font-['Manrope',sans-serif] text-[#404943] text-[14px] md:text-[16px] leading-[24px]">{p.desc}</p>

              <div className="flex flex-col gap-3 pt-1 md:pt-[8px]">
                {p.items.map((item) => (
                  <div key={item} className="flex gap-2 items-center">
                    <svg fill="none" height={20} width={20} viewBox="0 0 20 20">
                      <path d={svgPaths.p1caa9380} fill={p.itemColor} />
                    </svg>
                    <span className="font-['Manrope',sans-serif] text-[13px] md:text-[14px] leading-[20px]" style={{ color: p.itemColor }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
