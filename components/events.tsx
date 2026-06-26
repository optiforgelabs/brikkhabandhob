"use client";
import svgPaths from "@/public/V7/svgpaths";

const events = [
  {
    day: "24",
    month: "OCT",
    location: "Ramna Park, Dhaka",
    title: "Urban Forest Initiative",
    desc: "Joining forces to plant 500 indigenous trees in the heart of the city to improve air quality.",
  },
  {
    day: "05",
    month: "NOV",
    location: "University Campus",
    title: "Eco-Awareness Workshop",
    desc: "A seminar on sustainable waste management and composting for college students and youth.",
  },
  {
    day: "12",
    month: "NOV",
    location: "Coastal Belt",
    title: "Mangrove Protection Drive",
    desc: "Planting mangroves to protect coastal communities from erosion and seasonal storm surges.",
  },
];

const pastEventImages = ["/V7/momentsImg1.png", "/V7/momentsImg2.png", "/V7/momentsImg3.png", "/V7/momentsImg4.png"];

export default function EventsSection() {
  return (
    <div id="events" className="bg-[#f5f4ed] py-12 md:py-[80px] overflow-hidden w-full">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-[64px]">
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="font-['Manrope',sans-serif] text-[#0f5238] text-[13px] md:text-[16px] tracking-[3.2px] uppercase leading-[24px]">GET INVOLVED</p>
            <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[28px] md:text-[36px] leading-tight">Upcoming Gatherings</p>
          </div>
          <button className="flex gap-2 items-center hover:opacity-70 transition-opacity self-start sm:self-auto">
            <span className="font-['Manrope',sans-serif] text-[#0f5238] text-[14px] md:text-[16px] leading-[24px]">View Calendar</span>
            <svg fill="none" height={20} width={18} viewBox="0 0 18 20">
              <path d={svgPaths.p3c95900} fill="#0F5238" />
            </svg>
          </button>
        </div>

        {/* Event cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-[32px]">
          {events.map((ev) => (
            <div key={ev.title} className="bg-white rounded-[20px] md:rounded-[24px] border border-[rgba(191,201,193,0.3)] shadow-[0px_1px_1px_rgba(0,0,0,0.05)] p-6 md:p-[33px] flex flex-col gap-4">
              {/* Date + location */}
              <div className="flex gap-4 items-center">
                <div className="bg-[rgba(15,82,56,0.1)] flex flex-col items-center p-3 rounded-[10px] shrink-0">
                  <span className="font-['Manrope',sans-serif] text-[#0f5238] text-[20px] md:text-[24px] leading-tight">{ev.day}</span>
                  <span className="font-['Manrope',sans-serif] text-[#0f5238] text-[10px] md:text-[12px] tracking-[-0.6px] uppercase">{ev.month}</span>
                </div>
                <div className="flex gap-1 items-center">
                  <svg fill="none" height={20} width={16} viewBox="0 0 16 20">
                    <path d={svgPaths.p1869180} fill="#404943" />
                  </svg>
                  <span className="font-['Manrope',sans-serif] text-[#404943] text-[13px] md:text-[14px] leading-[20px]">{ev.location}</span>
                </div>
              </div>

              <p className="font-['Newsreader',sans-serif] text-[#1b1c18] text-[20px] md:text-[24px] leading-[32px]">{ev.title}</p>
              <p className="font-['Manrope',sans-serif] text-[#404943] text-[14px] md:text-[16px] leading-[24px] flex-1">{ev.desc}</p>

              <button className="border border-[#0f5238] rounded-[10px] md:rounded-[12px] py-3 text-center font-['Manrope',sans-serif] text-[#0f5238] text-[14px] md:text-[16px] leading-[24px] hover:bg-[#0f5238] hover:text-white transition-colors">Register Now</button>
            </div>
          ))}
        </div>

        {/* Past events scroller */}
        <div className="flex flex-col gap-4 md:gap-6 pt-10 md:pt-[64px]">
          <p className="font-['Manrope',sans-serif] text-[#0f5238] text-[12px] md:text-[16px] tracking-[3.2px] uppercase leading-[24px] text-center">MOMENTS FROM THE FIELD</p>
          <div className="flex gap-3 md:gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
            {pastEventImages.map((img, i) => (
              <div key={i} className="h-[160px] md:h-[192px] lg:flex-1 w-[276px] lg:w-auto shrink-0 rounded-[8px] overflow-hidden snap-start">
                <img alt={`Past event ${i + 1}`} className="w-full h-full object-cover" src={img} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
