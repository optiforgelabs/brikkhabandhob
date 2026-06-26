"use client";
import svgPaths from "@/public/V7/svgpaths";

const posts = [
  {
    img: "/V7/storiesImg1.png",
    tag: "Ecology",
    title: "How Native Trees Help Restore Local Micro-Climates",
    desc: "Discover the science behind our selection of native species and how they are cooling down the urban centers of Bangladesh.",
  },
  {
    img: "/V7/storiesImg2.png",
    tag: "Lifestyle",
    title: "5 Daily Habits to Reduce Your Plastic Footprint",
    desc: "Simple, actionable steps that every citizen can take to minimize the plastic waste entering our oceans and rivers.",
  },
  {
    img: "/V7/storiesImg3.png",
    tag: "Education",
    title: "Teaching the Next Generation of Earth Guardians",
    desc: "Our curriculum initiative is now in 15 schools, reaching over 2,000 students this semester with green education.",
  },
];

export default function BlogSection() {
  return (
    <div id="blog" className="bg-[#f5f4ed] py-12 md:py-[80px] w-full">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col gap-3 md:gap-4 items-center mb-10 md:mb-[64px]">
          <p className="font-['Manrope',sans-serif] text-[#0f5238] text-[13px] md:text-[16px] tracking-[3.2px] uppercase leading-[24px]">OUR JOURNAL</p>
          <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[28px] md:text-[36px] leading-tight text-center">Insights &amp; Stories</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-[32px]">
          {posts.map((post) => (
            <div key={post.title} className="bg-[#fbf9f2] rounded-[28px] md:rounded-[40px] p-4 md:p-[16px] flex flex-col gap-3 md:gap-[15.3px]">
              <div className="rounded-[16px] md:rounded-[24px] overflow-hidden aspect-[16/10]">
                <img alt={post.title} className="w-full h-full object-cover" src={post.img} />
              </div>

              <span className="bg-[#a0f4c8] text-[#005236] font-['Manrope',sans-serif] text-[11px] md:text-[12px] leading-[16px] px-3 md:px-[16px] py-[4px] rounded-full self-start">{post.tag}</span>

              <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[18px] md:text-[20px] leading-[1.4]">{post.title}</p>
              <p className="font-['Manrope',sans-serif] text-[#404943] text-[13px] md:text-[14px] leading-[20px] flex-1">{post.desc}</p>

              <button className="flex gap-2 items-center hover:opacity-70 transition-opacity pt-2">
                <span className="font-['Manrope',sans-serif] text-[#0f5238] text-[14px] md:text-[16px] leading-[24px]">Read More</span>
                <svg fill="none" height={9} width={19} viewBox="0 0 19 9">
                  <path d={svgPaths.p19756be0} fill="#0F5238" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
