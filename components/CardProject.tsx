'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

// --- ĐỊNH NGHĨA MÀU SẮC ĐỒNG BỘ ---\
const PRIMARY_TEXT_COLOR = '#32403B'; 
const WHITE_TEXT = '#FCFCFC';        
const ACCENT_COLOR = '#40514B';      
const SECONDARY_BG_COLOR = '#9ECCBB'; 
const FRAME_BG_COLOR = '#9ECCBB';     

// --- TYPE DỮ LIỆU CỦA PROJECT ---
interface ProjectData {
    title: string;
    subtitle: string;
    content: string;
    time: string;
    tag: string;
    imagePath: string; 
    detailUrl: string; 
}

interface ProjectCardProps {
    project: ProjectData;
}

/**
 * Component hiển thị một thẻ dự án. Đã cập nhật padding của Tag.
 */
const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    if (!project) return null;

    const [isHovered, setIsHovered] = useState(false);

    // Component Tag nhỏ dùng cho Card
    const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
        <span 
            // ⭐ ĐÃ CHỈNH SỬA: Thay đổi padding
            // px-3 (12px ngang), py-2 (8px dọc)
            className="text-xs font-semibold py-2 px-3 rounded-full uppercase tracking-wider leading-[130%]" 
            style={{ 
                backgroundColor: FRAME_BG_COLOR, 
                color: PRIMARY_TEXT_COLOR 
            }}
        >
            {children}
        </span>
    );

    // Styles (Giữ nguyên)
    const cardFrameStyle = {
        backgroundColor: FRAME_BG_COLOR, 
        padding: '8px',                  
    };
    
    const innerBodyStyle = {
        backgroundColor: isHovered ? FRAME_BG_COLOR : WHITE_TEXT, 
        transition: 'background-color 500ms ease-in-out',
    };

    const imageStyle = {
        opacity: isHovered ? 0.15 : 1, 
        transition: 'opacity 500ms ease-in-out' 
    };

    const overlayStyle = {
        backgroundColor: WHITE_TEXT, 
        opacity: isHovered ? 0.6 : 0, 
        transition: 'opacity 500ms ease-in-out',
        position: 'absolute' as 'absolute',
        inset: 0,
        borderRadius: '12px',
    };

    const contentStyle = {
        opacity: isHovered ? 1 : 0, 
        transition: 'opacity 500ms ease-in-out' 
    };

    return (
        // LỚP 1: Outer Frame (Bo góc 20px)
        <div 
            className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden cursor-pointer transition-shadow duration-300" 
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={cardFrameStyle}
        >
            {/* LỚP 2: Inner Body (Bo góc 12px) */}
            <div 
                 className="relative w-full h-full rounded-[12px]" 
                 style={innerBodyStyle} 
            >
                {/* Hình ảnh chính của dự án (Bo góc 12px) */}
                <img
                    src={project.imagePath}
                    alt={project.title}
                    className="w-full h-full object-cover rounded-[12px]" 
                    style={imageStyle} 
                    onError={(e) => {
                        e.currentTarget.onerror = null; 
                        e.currentTarget.src = `https://placehold.co/800x600/${FRAME_BG_COLOR.slice(1)}/${PRIMARY_TEXT_COLOR.slice(1)}?text=Image+Placeholder`;
                        e.currentTarget.alt = "Image Placeholder";
                    }}
                />
                {/* LỚP PHỦ (OVERLAY) */}
                <div style={overlayStyle} /> 
            </div>

            {/* HOVER CONTENT CONTAINER */}
            <div 
                className="absolute inset-0 p-6 sm:p-8 md:p-10 flex flex-col gap-4"
                style={{ color: PRIMARY_TEXT_COLOR, ...contentStyle }} 
            >
                {/* Phần Top Content (Row 1) */}
                <div 
                    className="flex flex-col gap-0"
                >
                    {/* Title */}
                    <h2 className="text-3xl font-bold leading-[130%]">
                        {project.title}
                    </h2>
                    {/* Subtitle */}
                    <h3 
                        className="text-lg font-semibold leading-[130%]"
                        style={{ color: ACCENT_COLOR }}
                    >
                        {project.subtitle}
                    </h3>
                </div>
                
                {/* Content (Row 2) */}
                <p 
                    className="text-base font-normal max-w-[90%] line-clamp-3 leading-[130%]"
                    style={{ 
                        flexGrow: 1 
                    }} 
                > 
                    {project.content}
                </p>


                {/* Phần Bottom Content (Row 3: Button + Time/Tag) */}
                <div className="flex flex-col gap-4">
                    
                    {/* Button "View detail" */}
                    <a
                        href={project.detailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-max flex items-center gap-1.5 text-lg font-medium py-2 px-5 rounded-xl border-2 transition-all duration-300 hover:opacity-80 group-hover:bg-opacity-90 leading-[130%]" 
                        style={{ 
                            backgroundColor: PRIMARY_TEXT_COLOR, 
                            borderColor: PRIMARY_TEXT_COLOR, 
                            color: WHITE_TEXT
                        }}
                    >
                        View detail
                        <ArrowUpRight strokeWidth={2} className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <div className="flex justify-between items-center text-sm font-medium">
                        {/* Time */}
                        <span style={{ color: ACCENT_COLOR }} className="leading-[130%]">
                            {project.time}
                        </span>
                        {/* Tag đã được cập nhật padding */}
                        <Tag>{project.tag}</Tag>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;