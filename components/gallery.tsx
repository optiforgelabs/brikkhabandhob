"use client";
import { useState } from "react";

const galleryImages = ["/V7/galleryImg1.png", "/V7/galleryImg2.png", "/V7/galleryImg3.png", "/V7/galleryImg4.png", "/V7/galleryImg5.png", "/V7/galleryImg6.png"];

const filters = ["All", "2026", "2025", "2024"];

export default function GallerySection() {
  const [active, setActive] = useState("All");

  return (
    <div id="gallery" className="bg-[#f8faf6] py-12 md:py-[80px] px-4 md:px-[40px] w-full">
      <div className="max-w-[1200px] mx-auto md:px-[24px]">
        {/* Header */}
        <div className="flex flex-col gap-3 items-center mb-6 md:mb-8">
          <p className="font-['Epilogue',sans-serif] font-bold text-[#191c1a] text-[28px] md:text-[36px] tracking-[-0.36px] leading-tight">Gallery</p>
          <p className="font-['Work_Sans',sans-serif] text-[#404943] text-[15px] md:text-[18px] leading-[28.8px] text-center">Moments from our journey towards a greener Earth.</p>
        </div>

        {/* Filter buttons */}
        <div className="flex gap-2 md:gap-4 items-center justify-center mb-6 md:mb-8 flex-wrap">
          {filters.map((f) => (
            <button key={f} onClick={() => setActive(f)} className={`px-5 md:px-[24px] py-2 md:py-[8px] rounded-full font-['Work_Sans',sans-serif] text-[14px] md:text-[16px] leading-[25.6px] transition-colors ${active === f ? "bg-[#0f5238] text-white" : "bg-[#eceeea] text-[#191c1a] hover:bg-[#d4d7d0]"}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Image grid — 2 cols on mobile, 3 on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
          {galleryImages.map((img, i) => (
            <div key={i} className="rounded-[8px] md:rounded-[12px] overflow-hidden aspect-square">
              <img alt={`Gallery image ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" src={img} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
