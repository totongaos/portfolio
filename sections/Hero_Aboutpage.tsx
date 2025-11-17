// file: Hero_Aboutpage.tsx (Đã sửa lỗi build và logic button)

'use client'; 

import React from 'react';
import Image from 'next/image'; 
import FlexibleButton from '@/components/Button'; 
import { ArrowUpRight } from 'lucide-react'; 

// Màu sắc được đồng bộ từ Hero_Pageproject.tsx
const PRIMARY_TEXT_COLOR = '#32403B'; // Màu chữ đậm (foreground)
const ACCENT_COLOR = '#40514B';      // Màu nền nút/nhấn mạnh (accent)
const CONTAINER_BG = '#B4E9D6';      // Màu nền section (primary)

/**
 * Component Hero Section cho trang giới thiệu (Hero_Aboutpage.tsx)
 * Đã cập nhật nội dung sang tiếng Anh.
 */
export const Hero_Aboutpage = (): JSX.ELEMENT => {

  // Đường dẫn hình ảnh đã được xác nhận ở bước trước
  const ABOUT_IMAGE_PATH = "/img_about_us.svg"; 

  return (
    <section 
      id="hero-aboutpage"
      className="w-full"
      style={{ backgroundColor: CONTAINER_BG }}
    >
      {/* Container chính: Margin 200px (xl:px-[200px]) */}
      <div className="w-full max-w-[1920px] mx-auto px-6 xl:px-[200px] py-16">
        
        {/* Cấu trúc Lưới 12 Cột: Image 4/12, Gap, Content 7/12 */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-12 md:gap-6 lg:gap-8">
            
            {/* 1. Cột Hình ảnh (4/12) - BÊN TRÁI. (Chiều cao 515px) */}
            <div 
                className="relative w-[300px] h-[300px] md:w-4/12 md:h-[515px]"
            >
                <Image
                  src={ABOUT_IMAGE_PATH} 
                  alt="Hong Dao UX/UI Designer Illustration"
                  layout="fill"
                  objectFit="contain" 
                  priority 
                />
            </div>
          
            {/* 2. Cột Nội dung (7/12) - BÊN PHẢI. */}
            <div
                className="w-full md:w-7/12 flex flex-col justify-center items-start space-y-6 text-center md:text-left"
                style={{ color: PRIMARY_TEXT_COLOR }}
            >
                {/* Tiêu đề chính: 64px, 130%, Bold */}
                <h1 
                    className="text-5xl sm:text-6xl font-bold leading-[130%] mb-4 w-full" 
                    style={{ 
                        color: PRIMARY_TEXT_COLOR,
                        fontSize: '64px', // Ép buộc font size 64px
                    }}
                >
                    A little about me
                </h1>
                
                {/* Mô tả - Đoạn 1 (Sub Title): 28px, 130%, Regular */}
                <p 
                    className="font-normal leading-[130%] w-full max-w-[800px] mx-auto md:mx-0"
                    style={{ fontSize: '28px' }} // Ép buộc font size 28px
                >
                    I'm Hong Dao (Totongaos) – <strong>UX/UI Designer</strong>.
                    <br />
                    I enjoy making designs that are simple and easy to use.
                </p>

                {/* Mô tả - Danh sách các điểm chính (Content): 20px, 130%, Regular */}
                <ul 
                    className="font-normal leading-[130%] space-y-4 w-full max-w-[800px] mx-auto md:mx-0 list-disc list-inside"
                    style={{ fontSize: '20px' }} // Ép buộc font size 20px
                >
                    <li>I have skills in <strong>UX research, wireframing, prototyping, and usability testing</strong>.</li>
                    <li>My past work as a <strong>teacher</strong> and <strong>tester</strong> helped me improve communication, problem-solving, and understanding users’ needs.</li>
                    <li>I love learning new things and always try to improve my design skills. My goal is to create products that are useful, clear, and enjoyable for people.</li>
                </ul>

                {/* Vùng chứa các nút CTA */}
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center md:justify-start items-center pt-4">
                    
                    {/* Nút 1: Check My Designs: variant="primary", không icon (Do đã sửa default trong Button.tsx) */}
                    <FlexibleButton 
                        variant="primary"
                        size="large" 
                        className="text-xl"
                    >
                        Check My Designs
                    </FlexibleButton>
                    
                    {/* Nút 2: My CV: variant="secondary", có icon */}
                    <FlexibleButton 
                        variant="secondary" 
                        size="large" 
                        IconComponent={ArrowUpRight} 
                        iconPosition="right"
                        iconSize={20}
                        iconStrokeWidth={2.5}
                        className="text-xl"
                    >
                        My CV
                    </FlexibleButton>
                </div>
            </div>
            
        </div>
      </div>
    </section>
  );
};

export default Hero_Aboutpage;