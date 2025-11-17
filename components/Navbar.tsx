'use client'; 

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
// ⭐ ĐÃ THÊM IMPORT LINK
import Link from 'next/link'; 

// ⭐ IMPORT FlexibleButton & TagMenu
import FlexibleButton from './Button'; 
import TagMenu from './Tagmenu'; 

// Màu sắc được lấy từ Footer để đồng bộ
const PRIMARY_COLOR = '#32403B'; 
const ACCENT_BG = '#40514B';      
const ACCENT_TEXT = '#FCFCFC';   
const NAVBAR_BG = '#B4E9D6'; 

// --- LOGIC CUỘN TÍCH HỢP NỘI TUYẾN START ---
// Hàm cuộn đến ID mục tiêu có tính năng bù trừ (offset)
function scrollToId(targetId: string, offset = 0) {
    if (typeof window === "undefined") return;

    const el = document.getElementById(targetId);
    if (!el) {
        console.warn(`Target element with ID: ${targetId} not found.`);
        return;
    }

    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
}

// Hàm lấy chiều cao của thanh navbar dính để dùng làm offset
function getNavbarOffset(navSelector = "[data-sticky-nav]"): number {
    if (typeof window === "undefined") return 0;
    
    const nav = document.querySelector<HTMLElement>(navSelector);
    return nav ? nav.offsetHeight : 0;
}
// --- LOGIC CUỘN TÍCH HỢP NỘI TUYẾN END ---

// Component Navbar chính

/**
 * Navbar component. Áp dụng Lưới 12 cột: Margin 200px (px-[200px]), Gutter 24px (gap-6)
 */
export const Navbar = (): JSX.ELEMENT => {
    // HÀM CUỘN SỬ DỤNG LOGIC TÙY CHỈNH (tính offset của navbar dính)
    const handleScrollToFooter = () => {
        const offset = getNavbarOffset(); 
        scrollToId('footer', offset);
    };


    return (
        <nav 
        data-sticky-nav
        className={`sticky top-0 z-10 w-full flex justify-center font-sans text-xl`}
        style={{ backgroundColor: NAVBAR_BG }}
        >
        {/* Container chính: Lề 200px (xl:px-[200px]) */}
        <div className="flex justify-between items-center w-full max-w-[1920px] mx-auto px-6 xl:px-[200px] py-4">
            
            {/* Logo/Tên thương hiệu - Totongaos (Bên trái) */}
            {/* ⭐ ĐÃ BỌC BẰNG LINK TRỎ VỀ TRANG CHỦ '/' */}
            <Link 
                href="/" 
                passHref
                className="text-2xl font-bold tracking-wider cursor-pointer" 
                style={{ color: PRIMARY_COLOR }}
            >
                Totongaos
            </Link>

            {/* Các liên kết điều hướng và nút (Bên phải) */}
            <div className="flex items-center gap-6">
            
            {/* ⭐ SỬ DỤNG: component TagMenu đã được import */}
            <TagMenu />
            
            {/* Vùng chứa nút Contact và Ngôn ngữ */}
            <div className="flex items-center gap-6">
                
                {/* NÚT CONTACT */}
                <FlexibleButton 
                    variant="primary" 
                    size="small" 
                    IconComponent={ChevronDown} 
                    onClick={handleScrollToFooter}
                    iconPosition="right"
                    iconSize={20} 
                    iconStrokeWidth={2.5} 
                    style={{ borderColor: PRIMARY_COLOR }} 
                >
                    Contact
                </FlexibleButton>
                
                {/* Lựa chọn Ngôn ngữ (EN) */}
                <div className="relative group flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
                <span className="font-medium" style={{ color: PRIMARY_COLOR }}>
                    EN
                </span>
                <ChevronDown className="w-5 h-5" strokeWidth={2.5} style={{ color: PRIMARY_COLOR }} />
                </div>
            </div>
            </div>
        </div>
        </nav>
    );
};

export default Navbar;