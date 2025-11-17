'use client';

import React, { useState, useRef, useEffect, useCallback, Fragment } from 'react';
import { usePathname } from 'next/navigation'; 

// NOTE: Cần đảm bảo Keyframes 'dot-arc-Y-move-up' đã được thêm vào globals.css
// --- DỮ LIỆU ĐIỀU HƯỚNG ---
interface NavItem {
    name: string;
    href: string; 
    isExternal: boolean;
}

const navItems: NavItem[] = [
    { name: 'Project', href: '/project', isExternal: false }, 
    { name: 'About', href: '/about', isExternal: false },
];
// --- KẾT THÚC DỮ LIỆU ---

const PRIMARY_COLOR = '#32403B';
const DOT_SIZE = 8; 
const CURVE_OFFSET_Y = 32; 
const PADDING_LEFT_PX = 24; 
const DOT_GAP_PX = 8; 
const TRANSITION_DURATION_MS = 500; 

// Interface để quản lý trạng thái di chuyển
interface DotStyles {
    x: number;
    y: number; // Vị trí Y ổn định
    opacity: number;
    isMoving: boolean; // Trạng thái kích hoạt animation Y
}

// Hàm tính toán vị trí mục tiêu
const calculateTargetPosition = (
    item: HTMLDivElement, 
    container: HTMLDivElement
): { x: number; y: number } => {
    const itemRect = item.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    const textStartOffset = (itemRect.left - containerRect.left) + PADDING_LEFT_PX;
    const targetX = textStartOffset - DOT_GAP_PX - (DOT_SIZE / 2); 
    const targetY = (itemRect.top - containerRect.top) + (itemRect.height / 2) - (DOT_SIZE / 2);
    
    return { x: targetX, y: targetY };
};

export const TagMenu = (): JSX.ELEMENT => {
    // ⭐ LẤY PATHNAME THỰC TẾ VÀ DÙNG NÓ LÀM INITIAL STATE (Dùng cho cả Project và About)
    const pathname = usePathname();
    const [currentPath, setCurrentPath] = useState<string>(pathname);
    const [dotStyles, setDotStyles] = useState<DotStyles>({ x: 0, y: 0, opacity: 0, isMoving: false });
    const [hasMounted, setHasMounted] = useState(false);
    
    const containerRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
    const isInitialMount = useRef(true); 

    const tagSpacing = 'px-6'; 

    // Hàm tính toán và cập nhật vị trí của dấu chấm
    const updateDotPosition = useCallback(() => {
        if (!containerRef.current) return;

        // Nếu đang ở Home ('/'), ta dùng '/project' để tính toán vị trí chờ
        const pathForPosition = currentPath === '/' ? '/project' : currentPath;
        
        const currentActiveItem = itemRefs.current[pathForPosition];
        
        // Logic tìm path trước đó để kích hoạt animation
        const prevPath = pathForPosition === '/project' ? '/about' : 
                         pathForPosition === '/about' ? '/project' : '/about';
        const prevActiveItem = itemRefs.current[prevPath];


        if (currentActiveItem) {
            const { x: targetX, y: targetY } = calculateTargetPosition(
                currentActiveItem, 
                containerRef.current
            );
            
            if (isInitialMount.current) {
                // Load ban đầu
                setDotStyles({ x: targetX, y: targetY, opacity: 1, isMoving: false });
                isInitialMount.current = false; 
                return; 
            }

            const isMovingNow = prevActiveItem && prevActiveItem.dataset.href !== pathForPosition;
            
            // LOGIC CHUYỂN ĐỘNG
            setDotStyles({ 
                x: targetX, 
                y: targetY, 
                // ĐIỀU KIỆN ẨN: opacity=0 khi ở Home ('/')
                opacity: currentPath === '/' ? 0 : 1, 
                isMoving: isMovingNow 
            });

        } else {
            // Ẩn dấu chấm nếu không tìm thấy item hoặc đang ở Home
            setDotStyles({ x: 0, y: 0, opacity: 0, isMoving: false }); 
        }
        
    }, [currentPath]);

    // useEffect để reset cờ isMoving sau khi animation kết thúc
    useEffect(() => {
        if (dotStyles.isMoving) {
            const timer = setTimeout(() => {
                setDotStyles(prev => ({ ...prev, isMoving: false }));
            }, TRANSITION_DURATION_MS);
            return () => clearTimeout(timer);
        }
    }, [dotStyles.isMoving]);

    // Cập nhật currentPath khi pathname Next.js thay đổi (chuyển trang)
    useEffect(() => {
        setCurrentPath(pathname);
    }, [pathname]);

    // Gọi khi component mount và khi currentPath thay đổi
    useEffect(() => {
        updateDotPosition();
        if (!hasMounted) {
             setHasMounted(true);
        }
        window.addEventListener('resize', updateDotPosition);
        return () => window.removeEventListener('resize', updateDotPosition);
    }, [currentPath, updateDotPosition, hasMounted]);


    return (
        <div
            ref={containerRef}
            className="flex items-center space-x-0 relative h-[50px]" 
        >
            
            {/* BỌC NGOÀI (DIV): DẤU CHẤM */}
            {(dotStyles.opacity > 0 || dotStyles.isMoving) && (
                <div
                    className={`
                        absolute top-0 left-0 w-2 h-2 rounded-full z-10
                        ${hasMounted ? `transition-transform duration-[${TRANSITION_DURATION_MS}ms] ease-in-out` : ''}
                    `}
                    style={{
                        transform: `translate(${dotStyles.x}px, ${dotStyles.y}px)`,
                        opacity: dotStyles.opacity,
                        '--curve-offset': `-${CURVE_OFFSET_Y}px`, 
                    }}
                >
                    {/* BỌC TRONG (SPAN): QUẢN LÝ VỊ TRÍ Y */}
                    <span
                        className={`
                            w-full h-full block rounded-full
                            ${dotStyles.isMoving 
                                ? `animate-[dot-arc-Y-move-up_${TRANSITION_DURATION_MS}ms_linear_forwards]` 
                                : 'transform-none'
                            }
                        `}
                        style={{
                            backgroundColor: PRIMARY_COLOR,
                        }}
                    />
                </div>
            )}
            
            {/* VÒNG LẶP MENU ITEMS */}
            {navItems.map((item) => {
                // So sánh với trạng thái local để xác định Active
                const isActive = item.href === currentPath;

                const activeClasses = isActive ? 'opacity-100' : 'opacity-80';
                const baseTextClasses = 'font-medium';
                const activeTextClasses = isActive ? 'font-semibold' : baseTextClasses; 

                return (
                    <Fragment key={item.name}>
                        {/* ⭐ SỬ DỤNG THẺ <a> VỚI href: Đảm bảo liên kết hoạt động */}
                        <a
                            href={item.href} 
                            ref={el => itemRefs.current[item.href] = el}
                            data-href={item.href} 
                            onClick={() => {
                                // Cập nhật trạng thái local cho hiệu ứng dấu chấm di chuyển
                                setCurrentPath(item.href); 
                            }}
                            className={`group relative flex items-center ${tagSpacing} hover:opacity-100 transition-opacity whitespace-nowrap ${activeClasses} cursor-pointer`}
                            style={{ color: PRIMARY_COLOR }}
                        >
                            <span
                                className={`
                                    transition-all duration-300
                                    group-hover:font-bold 
                                    ${activeTextClasses}
                                `}
                            >
                                {item.name}
                            </span>
                        </a>
                    </Fragment>
                );
            })}
        </div>
    );
};

export default TagMenu;