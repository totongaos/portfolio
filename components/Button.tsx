// file: Button.tsx

import React, { useState } from 'react';
import { LucideIcon, ArrowRight, ArrowUpRight } from 'lucide-react'; 

// --- LOGIC CUỘN MƯỢT TÍCH HỢP NỘI TUYẾN (Giữ nguyên) ---
function scrollToId(targetId: string, offset = 0) {
// ... (Logic giữ nguyên)
    if (typeof window === "undefined") return;
    const el = document.getElementById(targetId);
    if (!el) {
        console.warn(`Target element with ID: ${targetId} not found.`);
        return;
    }
    const nav = document.querySelector<HTMLElement>("[data-sticky-nav]");
    const navOffset = nav ? nav.offsetHeight : 0;
    
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
}
// --- END LOGIC CUỘN MƯỢT ---

// --- ĐỊNH NGHĨA MÀU SẮC (6 Biến Độc Lập theo yêu cầu) ---
const PRIMARY_BG_COLOR = '#32403B'; 
const SECONDARY_TEXT_COLOR = '#32403B'; 
const PRIMARY_TEXT_COLOR = '#B4E9D6'; 
const SECONDARY_BG_COLOR = '#B4E9D6'; 
const PRIMARY_HOVER_COLOR = '#50665E'; 
const SECONDARY_HOVER_COLOR = '#BFF7E3'; 


interface FlexibleButtonProps {
    children: React.ReactNode; 
    targetId?: string; 
    linkUrl?: string; 
    variant?: 'primary' | 'secondary' | 'custom'; // Thêm 'custom'
    // ĐÃ THÊM: Prop size
    size?: 'default' | 'small' | 'large'; // Thêm 'large' cho rõ ràng
    IconComponent?: LucideIcon | null;
    iconPosition?: 'left' | 'right'; 
    className?: string;
    onClick?: () => void; 
    iconSize?: number;
    iconStrokeWidth?: number;
    style?: React.CSSProperties; // Thêm style prop cho custom variant
}

const FlexibleButton: React.FC<FlexibleButtonProps> = (props) => {
    
    const { 
        children, 
        targetId, 
        linkUrl,
        variant = 'primary', 
        // ĐÃ THÊM: Prop size
        size = 'default', 
        // ⭐ FIX: Đổi giá trị mặc định từ ArrowRight sang null
        IconComponent = null, 
        iconPosition = 'right',
        className = '',
        onClick,
        iconSize = 20, 
        iconStrokeWidth = 2.5, 
        style = {}, // Thêm style prop
    } = props;


    const [isHovered, setIsHovered] = useState(false); 
    
    const handleClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
        if (targetId) {
            e.preventDefault(); 
            scrollToId(targetId, 20); 
        } else if (linkUrl) {
            // Xử lý link ngoài
        } else if (onClick) {
            onClick();
        }
    };
    
    let baseStyles = "";
    let dynamicStyles: React.CSSProperties = {}; 
    let defaultPrimaryStyle: React.CSSProperties = {}; 
    let finalStyle: React.CSSProperties = { ...style }; // Khởi tạo finalStyle với prop style

    // --- LOGIC XÁC ĐỊNH KÍCH THƯỚC (SIZE) MỚI ---
    let paddingClass: string;
    let textClass: string;
    // ⭐ GIỮ roundedClass = "rounded-lg" (8px) cho cả hai size
    const roundedClass = "rounded-lg"; 

    // Chuẩn hóa size 'default' thành 'large' để xử lý logic kích thước
    const actualSize = size === 'default' ? 'large' : size;

    if (actualSize === 'small') {
        // KÍCH THƯỚC NHỎ HƠN 4PX:
        paddingClass = "px-4 py-2"; // 16px ngang, 8px dọc
        textClass = "text-xl";    // 20px
    } else { // 'default' | 'large'
        // KÍCH THƯỚC MẶC ĐỊNH (LARGE):
        paddingClass = "px-5 py-3"; // 20px ngang, 12px dọc
        textClass = "text-xl";      // 20px
    }
    // --- END LOGIC KÍCH THƯỚC ---
    
    const gapClass = "gap-2"; // Giữ nguyên 8px
    
    if (variant === 'primary') {
        baseStyles = `border border-2`; 
        defaultPrimaryStyle.backgroundColor = PRIMARY_BG_COLOR; 
        defaultPrimaryStyle.borderColor = PRIMARY_BG_COLOR;     
        defaultPrimaryStyle.color = PRIMARY_TEXT_COLOR;         
        
        if (isHovered) {
            dynamicStyles.backgroundColor = PRIMARY_HOVER_COLOR;
            dynamicStyles.borderColor = PRIMARY_HOVER_COLOR; 
            dynamicStyles.color = PRIMARY_TEXT_COLOR; 
        }

        finalStyle = { ...finalStyle, ...defaultPrimaryStyle, ...dynamicStyles };

    } else if (variant === 'secondary') { 
        baseStyles = `border border-2 border-[${SECONDARY_TEXT_COLOR}]`;
        dynamicStyles.color = SECONDARY_TEXT_COLOR; 
        
        // Style mặc định secondary
        if (!isHovered) {
             dynamicStyles.backgroundColor = SECONDARY_BG_COLOR;
        }

        if (isHovered) {
            dynamicStyles.backgroundColor = SECONDARY_HOVER_COLOR;
        }
        
        // Cần đảm bảo style border và color text luôn được áp dụng
        finalStyle = { 
            ...finalStyle, 
            borderColor: SECONDARY_TEXT_COLOR, 
            borderWidth: '2px', // Ensure 2px border is applied
            borderStyle: 'solid', 
            color: SECONDARY_TEXT_COLOR, 
            ...dynamicStyles 
        };
        
    } else { // variant === 'custom'
        // Khi là custom, chỉ sử dụng style được truyền vào và dynamicStyles (nếu có logic hover custom)
        // Hiện tại không có logic hover custom, nên chỉ cần style được truyền vào
        finalStyle = { ...finalStyle };
    }
    
    const Icon = IconComponent;
    const iconClass = `w-[${iconSize}px] h-[${iconSize}px]`
    const content = (
        <>
            {/* Icon bên trái */}
            {Icon && iconPosition === 'left' && (
                <Icon className={iconClass} strokeWidth={iconStrokeWidth} />
            )}
            
            {/* Nội dung Text */}
            <span className={`font-medium whitespace-nowrap ${textClass} leading-[130%]`}> 
                {children}
            </span>
            
            {/* Icon bên phải, không dịch chuyển cho ArrowUpRight */}
            {Icon && iconPosition === 'right' && (
                <Icon 
                    // ⭐ Nếu Icon là ArrowRight, áp dụng hiệu ứng dịch chuyển
                    className={`${iconClass} transition-transform duration-300 ${Icon === ArrowRight ? 'group-hover:translate-x-1' : ''}`} 
                    strokeWidth={iconStrokeWidth} 
                />
            )}
        </>
    );
    
    const Tag = linkUrl ? 'a' : 'button';
    const propsTag = linkUrl ? { 
        href: linkUrl, 
        target: "_blank", 
        rel: "noopener noreferrer",
        onClick: handleClick as any 
    } : { 
        type: "button",
        onClick: handleClick as any
    };

    return (
        <div className={`relative group ${className}`}>
            <Tag
                onMouseEnter={() => setIsHovered(true)} 
                onMouseLeave={() => setIsHovered(false)}
                style={finalStyle} 
                
                className={`
                  flex items-center ${roundedClass} justify-center // ⭐ SỬ DỤNG roundedClass (luôn là rounded-lg)
                  transition-all duration-300 ease-in-out
                  ${variant !== 'custom' ? baseStyles : ''} // Chỉ áp dụng baseStyles cho primary/secondary
                  ${paddingClass}
                  ${gapClass}
                  cursor-pointer 
                `}
                {...propsTag} 
            >
                {content}
            </Tag>
        </div>
    );
};

export default FlexibleButton;