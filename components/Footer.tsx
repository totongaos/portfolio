'use client'; 

import React from "react";
// Import ChevronUp và Dribbble từ lucide-react
import { ChevronUp, Dribbble } from "lucide-react"; 

export const Footer = (): JSX.ELEMENT => {
  const contactInfo = {
    tagline: "Let's build something great together!",
    email: "totongaos5@gmail.com",
    phone: "036.367.4029",
    followText: "Follow me:",
  };

  const copyrightText = "Copyright © 2025 by Hong Dao (Totongaos)";

  // Hàm cuộn lên đầu trang (tích hợp)
  const handleScrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    // ⭐ Đã thêm id="footer" cho Navbar có thể cuộn tới
    <footer id="footer" className="flex flex-col w-full items-start justify-center relative font-sans">
      
      {/* 1. Phần Contact/Social (Áp dụng Lề 200px và Bố cục Nội dung + Nút)*/}
      <div 
        className="flex items-start justify-between px-[200px] py-[60px] relative self-stretch w-full flex-[0_0_auto] bg-[#9ECCBB]"
      >
        {/* Cột Nội dung (Chiếm hết phần không gian còn lại)*/}
        <div className="flex flex-col items-start gap-8 relative flex-1 grow">
          <div className="inline-flex flex-col items-start gap-2 relative flex-[0_0_auto]">
            <p className="relative w-fit mt-[-1.00px] font-semibold text-[#40514B] text-2xl tracking-[0] leading-[31.2px] whitespace-nowrap">
              {contactInfo.tagline}
            </p>

            <a
              href={`mailto:${contactInfo.email}`}
              // ⭐ ĐÃ BỔ SUNG: cursor-pointer
              className="relative w-fit font-bold text-[#32403B] text-[64px] tracking-[0] leading-[83.2px] whitespace-nowrap hover:opacity-80 transition-opacity cursor-pointer" 
              aria-label={`Email ${contactInfo.email}`}
            >
              {contactInfo.email}
            </a>
          </div>

          <p
            className="relative w-fit font-medium text-[#40514B] text-2xl tracking-[0] leading-[31.2px] whitespace-nowrap"
            aria-label="Phone: 036.367.4029"
          >
            {contactInfo.phone}
          </p>

          {/* Vùng Follow Me - Đã thay w-[490px] bằng flex và dùng gap-6 (24px Gutter)*/}
          <div className="flex items-center gap-6 relative flex-[0_0_auto]">
            <div className="relative w-fit font-semibold text-[#40514B] text-2xl tracking-[0] leading-[31.2px] whitespace-nowrap">
              {contactInfo.followText}
            </div>

            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow on Dribbble"
              // ⭐ ĐÃ BỔ SUNG: cursor-pointer
              className="hover:opacity-80 transition-opacity cursor-pointer" 
            >
              <Dribbble className="!relative !w-10 !h-10 !aspect-[1] text-[#32403B]" />
            </a>
            <a
              href="https://behance.net"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow on Behance"
              // ⭐ ĐÃ BỔ SUNG: cursor-pointer
              className="hover:opacity-80 transition-opacity cursor-pointer" 
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="#32403B"
                className="!relative !w-10 !h-10 !aspect-[1]"
              >
                <path d="M264 301.2C295.8 286 312.4 263 312.4 227.2C312.4 156.6 259.8 139.4 199.1 139.4L32 139.4L32 493.8L203.8 493.8C268.2 493.8 328.7 462.9 328.7 390.9C328.7 346.4 307.6 313.5 264 301.2zM109.9 199.9L183 199.9C211.1 199.9 236.4 207.8 236.4 240.4C236.4 270.5 216.7 282.6 188.9 282.6L109.9 282.6L109.9 199.9zM193.2 433.6L109.9 433.6L109.9 336L194.8 336C229.1 336 250.8 350.3 250.8 386.6C250.8 422.4 224.9 433.6 193.2 433.6zM551.7 192.9L408 192.9L408 158L551.7 158L551.7 192.9zM608 369.2C608 293.3 563.6 230 483.1 230C404.9 230 351.8 288.8 351.8 365.8C351.8 445.7 402.1 500.5 483.1 500.5C544.4 500.5 584.1 472.9 603.2 414.2L541 414.2C534.3 436.1 506.7 447.7 485.3 447.7C444 447.7 422.3 423.5 422.3 382.4L607.4 382.4C607.7 378.2 608 373.7 608 369.2zM422.4 338C424.7 304.3 447.1 283.2 480.9 283.2C516.3 283.2 534.1 304 537.1 338L422.4 338z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Nút Scroll To Top (Right) */}
        <button
          onClick={handleScrollToTop}
          // Nút này đã là button nên mặc định là cursor-pointer, nhưng tôi sẽ thêm class rõ ràng để đảm bảo
          // Kích thước: w-[60px] h-[60px]
          className="flex items-center justify-center w-[60px] h-[60px] rounded-full bg-[#32403B] hover:bg-[#50665E] transition-all duration-300 ease-in-out group ml-6 cursor-pointer" // <-- ĐÃ BỔ SUNG
          aria-label="Scroll to top"
          type="button"
        >
          <ChevronUp
            strokeWidth={4}
            className="!w-[44px] !h-[44px] text-[#BFF7E3] group-hover:text-[#BFF7E3] transition-colors duration-300 ease-in-out"
          />
        </button>
      </div>

      {/* 2. Phần Copyright */}
      <div className="flex h-[66px] items-center justify-start px-[200px] py-5 relative self-stretch w-full bg-[#9ECCBB]">
        <p className="relative w-fit mt-[-1.00px] font-medium text-[#32403B] text-xl tracking-[0] leading-[26.0px]">
          {copyrightText}
        </p>
      </div>
    </footer>
  );
};

export default Footer;