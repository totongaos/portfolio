"use client";
import React, { useState } from 'react';

/**
 * Component CardSkill
 * @param {object} props
 * @param {string} props.iconPath - Đường dẫn đến icon (ví dụ: '/icon_UI_design.svg')
 * @param {string} props.title - Tiêu đề của thẻ (ví dụ: 'UI Design')
 * @param {string[]} props.skills - Mảng các chuỗi là tên các kỹ năng
 */
const CardSkill = ({ iconPath, title, skills = [] }) => {
  // State để quản lý trạng thái hover
  const [isHovered, setIsHovered] = useState(false);

  // Định nghĩa màu sắc và kích thước theo yêu cầu
  const bgColorCard = '#BDF5E1';
  const bgColorTag = '#B4E9D6';
  const textColor = '#32403B';

  // --- Thuộc tính Border động ---
  // Màu stroke mặc định đã cập nhật theo yêu cầu: #9ECCBB
  const defaultStrokeColor = '#9ECCBB'; 
  // Màu stroke khi hover (giữ nguyên #32403B)
  const hoverStrokeColor = '#32403B';
  
  // Độ dày stroke mặc định đã cập nhật theo yêu cầu: 1.4px
  const defaultStrokeWeight = '1.4px';
  // Độ dày stroke khi hover (giữ nguyên 2px)
  const hoverStrokeWeight = '2px';

  return (
    <div 
      // Padding ngoài của CardSkill: p-10 (40px)
      className="p-10 rounded-2xl flex flex-col space-y-4 transition-all duration-250 ease-in cursor-pointer" 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        backgroundColor: bgColorCard, 
        color: textColor,
        // Áp dụng border động dựa trên trạng thái hover: Default stroke: 1.4px solid #9ECCBB
        border: isHovered 
          ? `${hoverStrokeWeight} solid ${hoverStrokeColor}` 
          : `${defaultStrokeWeight} solid ${defaultStrokeColor}`, // Áp dụng default stroke 1.4px #9ECCBB
      }}
    >
      
      {/* Phần Icon */}
      <div className="w-10 h-10">
        <img 
          src={iconPath} 
          alt={`${title} Icon`} 
          className="w-full h-full object-contain"
        />
      </div>

      {/* Phần Tiêu đề: semibold, 24px */}
      <h2 
        className="text-2xl font-semibold"
        style={{ color: textColor }}
      >
        {title}
      </h2>

      {/* Phần Tag Skills */}
      <div className="flex flex-wrap gap-3 pt-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            // Đã thay đổi padding từ 'px-4 py-2' thành 'px-3 py-2'
            // px-3 = 12px, py-2 = 8px
            className="px-3 py-2 rounded-lg" 
            style={{ 
              backgroundColor: bgColorTag, 
              fontSize: '14px',
              fontWeight: 500, // Medium
              color: textColor
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CardSkill;