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
 * Component Hero Section cho trang chủ (Hero_Homepage.tsx)
 * Đã áp dụng bố cục lưới 12 cột: Image (4/12) - Content (7/12).
 * Đã FIX: Sửa lỗi cấu trúc, đặt chiều cao Image Frame là 515px.
 */
export const Hero_Homepage = (): JSX.ELEMENT => {

  const HOME_IMAGE_PATH = "/img_home.svg";

  return (
    <section 
      id="hero-homepage"
      className="w-full"
      style={{ backgroundColor: CONTAINER_BG }}
    >
      {/* Container chính: Áp dụng Margin 200px (xl:px-[200px]) */}
      <div className="w-full max-w-[1920px] mx-auto px-6 xl:px-[200px] py-16">
        
        {/* Cấu trúc Lưới 12 Cột: Image 4/12, Gap, Content 7/12.
            Đã khôi phục bố cục ngang và gap theo Hero_Pageproject.tsx
        */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-12 md:gap-6 lg:gap-8">
            
            {/* 1. Cột Hình ảnh (4/12) - BÊN TRÁI. 
                ⭐ ĐIỀU CHỈNH: Gán md:w-4/12 và đặt md:h-[515px] theo yêu cầu
            */}
            <div 
                className="relative w-[300px] h-[300px] md:w-4/12 md:h-[515px]"
            >
                <Image
                  src={HOME_IMAGE_PATH} 
                  alt="Hong Dao UX/UI Designer Illustration"
                  layout="fill"
                  objectFit="contain" 
                  priority 
                />
            </div>
          
            {/* 2. Cột Nội dung (7/12) - BÊN PHẢI.
                ⭐ ĐIỀU CHỈNH: Đã xóa div bao ngoài lỗi và giữ nguyên md:w-7/12
            */}
            <div
                className="w-full md:w-7/12 flex flex-col justify-center items-start space-y-4 text-center md:text-left"
                style={{ color: PRIMARY_TEXT_COLOR }}
            >
                {/* Tiêu đề chính */}
                <h1 
                    className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[100%] mb-2 w-full" 
                    style={{ color: PRIMARY_TEXT_COLOR }}
                >
                    Hi, I'm <span className="font-bold">Hong Dao</span>
                    <br />
                    you can call me <span className="font-bold">Totongaos</span>
                </h1>
                
                {/* Mô tả */}
                <p className="text-lg sm:text-xl font-normal leading-[130%] mb-6 w-full max-w-[800px] mx-auto md:mx-0">
                    As a <span className="font-semibold">UX/UI Designer,</span>
                    <br />
                    I enjoy making designs that are simple and easy to use.
                </p>

                {/* Vùng chứa các nút CTA */}
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center md:justify-start items-center">
                    
                    {/* Nút 1: View about me (Primary) */}
                    <FlexibleButton 
                        variant="custom"
                        size="large" 
                        className="text-xl"
                        style={{ backgroundColor: ACCENT_COLOR, color: 'white', borderColor: ACCENT_COLOR }}
                    >
                        View about me
                    </FlexibleButton>
                    
                    {/* Nút 2: My CV (Secondary) */}
                    <FlexibleButton 
                        variant="custom" 
                        size="large" 
                        IconComponent={ArrowUpRight} 
                        iconPosition="right"
                        iconSize={20}
                        iconStrokeWidth={2.5}
                        className="text-xl"
                        style={{ backgroundColor: 'transparent', color: PRIMARY_TEXT_COLOR, borderColor: PRIMARY_TEXT_COLOR, borderWidth: '2px' }}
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

export default Hero_Homepage;