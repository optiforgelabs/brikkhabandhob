// import svgPaths from "../../imports/V7/svg-r0gunr28oi";
"use client";
import svgPaths from "@/public/V7/svgpaths";

const panels = [
  {
    borderColor: "#0f5238",
    iconPath: svgPaths.p39572080,
    iconFill: "#0F5238",
    iconW: 36,
    iconH: 24,
    viewBox: "0 0 36 24",
    title: "Become a Member",
    desc: "Join our network of passionate individuals and participate in local environmental initiatives.",
    btnBg: "#2d6a4f",
    btnText: "#a8e7c5",
    btnLabel: "Join Now",
  },
  {
    borderColor: "#944925",
    iconPath: svgPaths.p1c71b900,
    iconFill: "#944925",
    iconW: 33.015,
    iconH: 30,
    viewBox: "0 0 33.015 30",
    title: "Sponsor a Project",
    desc: "Partner with us as a corporate sponsor to fund large-scale reforestation and clean-up efforts.",
    btnBg: "#fe9e72",
    btnText: "#773310",
    btnLabel: "Partner With Us",
  },
  {
    borderColor: "#713638",
    iconPath: svgPaths.pd825500,
    iconFill: "#713638",
    iconW: 31.5,
    iconH: 30.75,
    viewBox: "0 0 31.5 30.75",
    title: "Make a Donation",
    desc: "Your financial support directly funds saplings, tools, and educational materials for our campaigns.",
    btnBg: "#8d4d4e",
    btnText: "#ffcfce",
    btnLabel: "Donate Now",
  },
];

export default function GetInvolved() {
  return (
    <div id="get-involved" className="bg-[#eaf5ee] py-12 md:py-[80px] px-4 md:px-[40px] w-full">
      <div className="max-w-[1200px] mx-auto md:px-[24px]">
        {/* Header */}
        <div className="flex flex-col gap-3 items-center mb-10 md:mb-[64px] text-center">
          <p className="font-['Epilogue',sans-serif] font-bold text-[#191c1a] text-[28px] md:text-[36px] tracking-[-0.36px] leading-tight">Get Involved</p>
          <p className="font-['Work_Sans',sans-serif] text-[#404943] text-[15px] md:text-[18px] leading-[1.6] max-w-[672px]">There are many ways to support our mission. Choose how you want to make an impact today.</p>
        </div>

        {/* Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-[32px]">
          {panels.map((panel) => (
            <div key={panel.title} className="bg-[#f8faf6] rounded-[12px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] relative overflow-hidden">
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-[4px] rounded-t-[12px]" style={{ background: panel.borderColor }} />

              <div className="flex flex-col gap-3 items-center pb-8 pt-9 px-6 md:px-8">
                <svg fill="none" height={panel.iconH} width={panel.iconW} viewBox={panel.viewBox}>
                  <path d={panel.iconPath} fill={panel.iconFill} />
                </svg>

                <p className="font-['Epilogue',sans-serif] text-[#191c1a] text-[20px] md:text-[24px] leading-tight text-center pt-1">{panel.title}</p>
                <p className="font-['Work_Sans',sans-serif] text-[#404943] text-[14px] md:text-[16px] leading-[1.6] text-center pb-2">{panel.desc}</p>

                <button className="w-full rounded-[8px] py-3 text-center font-['Work_Sans',sans-serif] text-[14px] md:text-[16px] leading-[25.6px] hover:opacity-90 transition-opacity" style={{ background: panel.btnBg, color: panel.btnText }}>
                  {panel.btnLabel}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
