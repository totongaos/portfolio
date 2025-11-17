'use client';

import React from 'react';
// ĐÃ SỬA LỖI ĐƯỜNG DẪN: Import FlexibleButton từ ../components/Button.tsx
import FlexibleButton from '../components/Button.tsx';
// Import icon cần thiết
import { ArrowUpRight } from 'lucide-react';

// Màu sắc được đồng bộ
const PRIMARY_TEXT_COLOR = '#32403B';
const ACCENT_COLOR = '#40514B';
const CONTAINER_BG = '#B4E9D6';

/**
 * Project Intro Section - Giới thiệu về không gian thiết kế của Hong Dao.
 * * Áp dụng Lưới 12 cột: Margin 200px (px-[200px]), Gutter 24px (gap-6)
 * - Hình ảnh: 4 cột
 * - Khoảng cách: 1 cột (được mô phỏng qua gap và flexbox)
 * - Nội dung: 7 cột
 */
const ProjectIntro: React.FC = () => {

    // Đường dẫn tương đối chuẩn cho tệp nằm trong thư mục Public
    const PROJECT_IMAGE_PATH = "/img_project.svg";

    return (
        <section
            id="project-intro"
            className="w-full"
            style={{ backgroundColor: CONTAINER_BG }}
        >
            {/* Container chính: Lề 200px (xl:px-[200px]) */}
            <div className="flex justify-between items-center w-full max-w-[1920px] mx-auto px-6 xl:px-[200px] py-16">

                {/* Cấu trúc 12 cột: 4 cột + 1 cột khoảng cách + 7 cột nội dung */}
                <div className="flex flex-col md:flex-row items-stretch justify-between w-full gap-12 md:gap-6 lg:gap-8">
                    {/* Lưu ý: gap-6 trong Tailwind tương đương 24px (gutter).
                      Để đạt được tỷ lệ 4-7 trong 12 cột (có khoảng trống 1 cột), ta đặt
                      Hình ảnh (4/12) và Nội dung (7/12).
                      Tổng 4/12 + 7/12 = 11/12. Khoảng cách còn lại (1/12) sẽ được tự động
                      chia vào gap hoặc margin do flexbox `justify-between` hoặc `justify-start`
                      kết hợp với `gap` đảm nhận vai trò khoảng trống và gutter.
                    */}

                    {/* 1. Cột Hình ảnh (4/12) */}
                    <div className="w-full md:w-4/12 max-w-[550px] flex justify-center items-start order-1 md:order-1">
                        <img
                            src={PROJECT_IMAGE_PATH}
                            alt="Project Introduction Visual"
                            className="w-full h-auto object-cover"
                            onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.style.display = 'none';
                                const parent = e.currentTarget.parentElement;
                                if (parent) {
                                    parent.innerHTML = `
                                        <div class="w-full aspect-[4/3] flex items-center justify-center text-xl font-light"
                                             style="background-color: transparent; color: ${PRIMARY_TEXT_COLOR}; border: 1px dashed ${ACCENT_COLOR};">
                                            Hình ảnh: /img_project.svg (4 Cột Width, Max 550px)
                                        </div>
                                    `;
                                }
                            }}
                        />
                    </div>

                    {/* 2. Cột Nội dung (7/12) */}
                    <div
                        className="w-full md:w-7/12 min-h-[50vh] flex flex-col justify-center items-start space-y-8 order-2 md:order-2"
                    >

                        {/* 1. Tiêu đề chính */}
                        <h1
                            // ⭐ ĐÃ CHỈNH SỬA: line-height từ 130% sang 100%
                            className="text-[40px] sm:text-[56px] lg:text-[64px] font-bold leading-[100%]"
                            style={{ color: PRIMARY_TEXT_COLOR }}
                        >
                            Welcome to my design world
                        </h1>

                        {/* 2. Mô tả ngắn */}
                        <p
                            // Giữ nguyên line-height 130% cho mô tả
                            className="text-xl sm:text-2xl lg:text-[28px] font-normal leading-[130%] w-full max-w-[800px]"
                            style={{ color: ACCENT_COLOR }}
                        >
                            This is where I share design projects, personal experiments, and ideas I’ve developed along my learning journey.
                        </p>

                        {/* 3. Vùng chứa các nút CTA */}
                        {/* 🚀 CHỈNH SỬA CUỐI CÙNG: Thêm `items-center` để 2 button thẳng hàng tâm, và giữ `justify-start` để không làm dịch chuyển khối nội dung. */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start items-center">

                            {/* Nút 1: View about me (Primary) - ĐÃ THÊM className="text-xl" */}
                            <FlexibleButton
                                targetId="about-me"
                                variant='primary'
                                IconComponent={null}
                                className="text-xl"
                            >
                                View about me
                            </FlexibleButton>

                            {/* Nút 2: My CV (Secondary) - ĐÃ THÊM className="text-xl" */}
                            <FlexibleButton
                                linkUrl="/path/to/my/cv.pdf"
                                variant='secondary'
                                IconComponent={ArrowUpRight}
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

export default ProjectIntro;