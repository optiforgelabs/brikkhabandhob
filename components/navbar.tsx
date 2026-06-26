// import Image from "next/image";

// export default function Navbar() {
//   return (
//     // ECEDEB
//     <nav className="flex items-center justify-between px-8 py-4 bg-[#ECEDEB]">
//       <div className="flex items-center gap-2">
//         <Image src="/homepageImages/siteLogo.png" alt="Site Logo" width={50} height={50} />
//         <span className="text-green text-xl font-bold">বৃক্ষবান্ধব</span>
//       </div>

//       <ul className="flex gap-8 text-white">
//         <li className="flex align-center justify-center ">
//           <a href="#">Who We Are</a>
//         </li>
//         <li className="flex align-center justify-center ">
//           <a href="#">Events</a>
//         </li>
//         <li className="flex align-center justify-center ">
//           <a href="#">Projects</a>
//         </li>
//         <li className="flex align-center justify-center ">
//           <a href="#">Gallery</a>
//         </li>
//         <li className="flex align-center justify-center ">
//           <a href="#">Blog</a>
//         </li>
//         <li className="flex align-center justify-center ">
//           <a href="#">Get Involved</a>
//         </li>
//       </ul>

//       <button className="bg-white text-green-800 px-4 py-2 rounded-full font-semibold">Join Us</button>
//     </nav>
//   );
// }
"use client";
import Image from "next/image";

import { useState } from "react";

const navLinks = [
  { label: "Who We Are", id: "who-we-are" },
  { label: "Events", id: "events" },
  { label: "Projects", id: "projects" },
  { label: "Gallery", id: "gallery" },
  { label: "Blog", id: "blog" },
  { label: "Get Involved", id: "get-involved" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  return (
    <div className="fixed backdrop-blur-[6px] bg-[rgba(250,250,249,0.9)] left-0 right-0 top-0 z-50 border-b border-[#e7e5e4] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
          {/* Logo */}
          <button onClick={() => scrollTo("hero")} className="flex gap-2 items-center shrink-0">
            <div className="rounded-full size-9 md:size-[50px] overflow-hidden">
              <Image src="/homepageImages/siteLogo.png" className="object-cover size-full" alt="Site Logo" width={50} height={50} />
            </div>
            <span className="font-['Inter',sans-serif] text-[#065f46] text-lg md:text-[24px] leading-tight">বৃক্ষবান্ধব</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex gap-6 xl:gap-8 items-center">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => scrollTo(link.id)} className="font-['Manrope',sans-serif] text-[#57534e] text-[13px] xl:text-[14px] tracking-[0.7px] hover:text-[#065f46] transition-colors whitespace-nowrap">
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <button onClick={() => scrollTo("get-involved")} className="hidden lg:block bg-[#0f5238] drop-shadow-[0px_2px_0px_#30312c] font-['Manrope',sans-serif] text-[13px] xl:text-[14px] text-white tracking-[0.7px] px-5 py-2.5 rounded-full hover:bg-[#0d4530] transition-colors whitespace-nowrap">
            Join Us
          </button>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden flex flex-col gap-[5px] p-2" aria-label="Toggle menu">
            <span className={`block w-6 h-0.5 bg-[#1b1c18] transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#1b1c18] transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#1b1c18] transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden bg-[rgba(250,250,249,0.98)] border-t border-[#e7e5e4] px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => scrollTo(link.id)} className="font-['Manrope',sans-serif] text-[#57534e] text-[15px] tracking-[0.5px] py-3 text-left hover:text-[#065f46] transition-colors border-b border-[#f0ede6] last:border-0">
                {link.label}
              </button>
            ))}
            <button onClick={() => scrollTo("get-involved")} className="mt-3 bg-[#0f5238] font-['Manrope',sans-serif] text-[14px] text-white tracking-[0.7px] px-5 py-3 rounded-full hover:bg-[#0d4530] transition-colors self-start">
              Join Us
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// const navLinks = [
//   { label: "Who We Are", id: "who-we-are" },
//   { label: "Events", id: "events" },
//   { label: "Projects", id: "projects" },
//   { label: "Gallery", id: "gallery" },
//   { label: "Blog", id: "blog" },
//   { label: "Get Involved", id: "get-involved" },
// ];

// export default function Navbar() {
//   const scrollTo = (id: string) => {
//     document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <div className="fixed backdrop-blur-[6px] bg-[rgba(250,250,249,0.9)] left-0 right-0 top-0 z-50 border-b border-[#e7e5e4] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
//       <div className="max-w-[1280px] mx-auto">
//         <div className="flex items-center justify-between px-[32px] py-[16px]">
//           {/* Logo */}
//           <button onClick={() => scrollTo("hero")} className="flex gap-[10px] items-center">
//             <div className="rounded-[50px] size-[50px] overflow-hidden">
//               {/* <img alt="logo" className="object-cover size-full" src={Image} /> */}
//               <Image src="/homepageImages/siteLogo.png" className="object-cover size-full" alt="Site Logo" width={50} height={50} />
//             </div>
//             <span className="font-['Inter',sans-serif] text-[#065f46] text-[24px] leading-[32px]">বৃক্ষবান্ধব</span>
//           </button>

//           {/* Nav links */}
//           <nav className="flex gap-[32px] items-center">
//             {navLinks.map((link) => (
//               <button key={link.id} onClick={() => scrollTo(link.id)} className="font-['Manrope',sans-serif] text-[#57534e] text-[14px] tracking-[0.7px] hover:text-[#065f46] transition-colors">
//                 {link.label}
//               </button>
//             ))}
//           </nav>

//           {/* CTA */}
//           <button onClick={() => scrollTo("get-involved")} className="bg-[#0f5238] drop-shadow-[0px_2px_0px_#30312c] font-['Manrope',sans-serif] text-[14px] text-white tracking-[0.7px] px-[24px] py-[10px] rounded-[9999px] hover:bg-[#0d4530] transition-colors">
//             Join Us
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
