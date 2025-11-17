'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectCard from '../components/CardProject'; 

// --- ĐỊNH NGHĨA MÀU SẮC ĐỒNG BỘ THEO PALETTE ---
const PRIMARY_TEXT_COLOR = '#32403B';
const FRAME_BG_COLOR = '#9ECCBB';     
const ACCENT_COLOR = '#40514B';
const BACKGROUND_COLOR = '#B4E9D6';
const WHITE_TEXT = '#FCFCFC';

// --- MÀU SẮC MỚI CHO TRẠNG THÁI HOVER ---
const HOVER_BG_COLOR = '#BFF7E3'; // Màu nền hover

// =================================================================
// 1. DỮ LIỆU DỰ ÁN VÀ INTERFACE
// =================================================================

interface ProjectData {
    title: string;
    subtitle: string;
    content: string;
    time: string;
    tag: string;
    imagePath: string;
    detailUrl: string;
}

const PROJECTS: ProjectData[] = [
    {
        title: "Domi",
        subtitle: "Interior design mobile app",
        content: "A mobile application to help users visualize and purchase furniture, leveraging AR technology for in-room placement.",
        time: "10.09.2025",
        tag: "Mobile App", 
        imagePath: "/img_card_project/img_domi.png",
        detailUrl: "#project-domi-detail"
    },
    {
        title: "Driply",
        subtitle: "Water drinking reminder app",
        content: "Driply reminds you to drink water regularly. This little friend will help you build the habit of staying hydrated every day.",
        time: "08.07.2025",
        tag: "Mobile App", 
        imagePath: "/img_card_project/img_driply.png",
        detailUrl: "#project-driply-detail"
    },
    {
        title: "Eztro",
        subtitle: "Website for digital agency",
        content: "Designing a modern, responsive website for a creative digital agency, focusing on clear service offerings and case studies.",
        time: "01.06.2025",
        tag: "Mobile App",
        imagePath: "/img_card_project/img_eztro.png",
        detailUrl: "#project-eztro-detail"
    },
    {
        title: "Toto",
        subtitle: "Timekeeping App",
        content: "Toto is a web app that helps employees check in quickly, accurately and transparently.",
        time: "01.09.2024",
        tag: "Web app", 
        imagePath: "/img_card_project/img_toto.png",
        detailUrl: "#project-totongaos-detail"
    },
];


// =================================================================
// 2. COMPONENT PHỤ: TagFilter (Đã thêm frame group và gap 16px)
// =================================================================

interface TagFilterProps {
    tags: string[];
    selectedTag: string;
    onTagSelect: (tag: string) => void;
    tagCounts: { [key: string]: number };
}

/**
 * Component hiển thị các nút tag để lọc dự án.
 */
const TagFilter: React.FC<TagFilterProps> = ({ tags, selectedTag, onTagSelect, tagCounts }) => {

    const HOVER_STATE_STYLE = {
        backgroundColor: HOVER_BG_COLOR, 
        color: PRIMARY_TEXT_COLOR,      
        borderColor: FRAME_BG_COLOR,    
    };

    return (
        // ⭐ ĐÃ THÊM: Frame bao quanh các tag filter với gap 16px (gap-4)
        <div className="flex flex-wrap gap-4"> 
            {['All', ...tags].map(tag => {
                const isSelected = tag === selectedTag;
                const [isHovered, setIsHovered] = useState(false);
                
                const count = tagCounts[tag] || 0;

                const activeStyle = {
                    backgroundColor: PRIMARY_TEXT_COLOR,
                    color: BACKGROUND_COLOR,
                    borderColor: PRIMARY_TEXT_COLOR, 
                };

                const defaultStyle = {
                    backgroundColor: BACKGROUND_COLOR,
                    color: PRIMARY_TEXT_COLOR,
                    borderColor: FRAME_BG_COLOR, 
                };

                let finalStyle = isSelected ? activeStyle : defaultStyle;

                if (!isSelected && isHovered) {
                    finalStyle = HOVER_STATE_STYLE;
                }

                return (
                    <button
                        key={tag}
                        onClick={() => onTagSelect(tag)}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        className={`
                            text-base font-medium 
                            py-3 px-5 rounded-full                     
                            transition-all duration-300 ease-in-out whitespace-nowrap
                            cursor-pointer leading-[130%] border-2
                        `}
                        style={finalStyle}
                    >
                        {tag} ({count})
                    </button>
                );
            })}
        </div>
    );
};


// =================================================================
// 3. COMPONENT CHÍNH: ProjectDisplay
// =================================================================

/**
 * Section hiển thị lưới các ProjectCard và bộ lọc.
 */
const ProjectDisplay: React.FC = () => {

    const [selectedTag, setSelectedTag] = useState<string>('All');

    const uniqueTags = useMemo(() => {
        const tags = PROJECTS.map(p => p.tag);
        return Array.from(new Set(tags)).sort();
    }, []);
    
    const tagCounts = useMemo(() => {
        const counts: { [key: string]: number } = { 'All': PROJECTS.length };
        PROJECTS.forEach(project => {
            counts[project.tag] = (counts[project.tag] || 0) + 1;
        });
        return counts;
    }, []);

    const filteredProjects = useMemo(() => {
        if (selectedTag === 'All') {
            return PROJECTS;
        }
        return PROJECTS.filter(project => project.tag === selectedTag);
    }, [selectedTag]);

    const displayedProjects = filteredProjects.slice(0, 6);

    const handleTagSelect = useCallback((tag: string) => {
        setSelectedTag(tag);
    }, []);

    return (
        <section
            id="project-display"
            className="w-full py-6 md:py-12 lg:py-16"
            style={{ backgroundColor: BACKGROUND_COLOR }}
        >
            <div className="max-w-[1920px] mx-auto px-6 xl:px-[200px]">

                {/* 1. HEADER (Tiêu đề chính) */}
                <div className="flex flex-col items-start mb-8">
                    <h2
                        className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[130%]" 
                        style={{ color: PRIMARY_TEXT_COLOR }}
                    >
                        Featured Projects
                    </h2>
                </div>

                {/* 2. BỘ LỌC TAG */}
                {/* Giữ nguyên gap 4 ở đây để phân tách tiêu đề "Filter by:" và nhóm TagFilter */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-12 md:mb-16">
                    <p
                        className="text-base sm:text-xl lg:text-2xl font-semibold whitespace-nowrap leading-[130%]" 
                        style={{ color: ACCENT_COLOR }}
                    >
                        Filter by:
                    </p>
                    <TagFilter
                        tags={uniqueTags}
                        selectedTag={selectedTag}
                        onTagSelect={handleTagSelect}
                        tagCounts={tagCounts} 
                    />
                </div>


                {/* 3. PROJECT GRID */}
                <div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {/* Render các Project Card đã được lọc */}
                    {displayedProjects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}

                    {/* Hiển thị thông báo nếu không có dự án nào khớp */}
                    {displayedProjects.length === 0 && (
                        <div className="col-span-full text-center py-12">
                            <p className="text-2xl font-medium leading-[130%]" style={{ color: PRIMARY_TEXT_COLOR }}> 
                                Không có dự án nào thuộc tag "{selectedTag}".
                            </p>
                            <button
                                onClick={() => setSelectedTag('All')}
                                className="mt-4 text-lg font-medium py-2 px-5 rounded-xl border transition-all duration-300 ease-in-out leading-[130%]" 
                                style={{ backgroundColor: PRIMARY_TEXT_COLOR, color: WHITE_TEXT }}
                            >
                                Xem tất cả dự án
                            </button>
                        </div>
                    )}


                </div>

            </div>
        </section>
    );
};

export default ProjectDisplay;