import React from 'react';
import CardSkill from '../components/Card_Skill'; 

// Dữ liệu cho các thẻ kỹ năng
const skillData = [
  {
    // Icon Path: Cập nhật theo yêu cầu 2. Đường dẫn tương đối trong public
    iconPath: '/icon_card_skill/icon_Ux.svg', 
    title: 'UX Design',
    skills: ['UX Research', 'User Flow & Wireframing', 'Usability Testing'],
  },
  {
    // Icon Path: Giữ nguyên Icon cho UI Design
    iconPath: '/icon_card_skill/icon_UI_design.svg', 
    title: 'UI Design',
    skills: ['Figma', 'Lottielab', 'Protopie', 'Webflow', 'Ai', 'Ps'],
  },
  {
    // Icon Path: Cập nhật theo yêu cầu 3. Đường dẫn tương đối trong public
    iconPath: '/icon_card_skill/icon_code.svg', 
    title: 'Front-end Basics',
    skills: ['HTML', 'CSS', 'SQL', 'Python (Basic)'],
  },
];

const SkillsExpertise: React.FC = () => {
  // Màu nền tổng thể section theo yêu cầu 1 (#B4E9D6)
  const sectionBgColor = '#B4E9D6';

  return (
    <section 
      // Giữ nguyên py-16, md:py-24. Bỏ px-4 sm:px-6 lg:px-8 ở đây
      className="py-16 md:py-24" 
      style={{ backgroundColor: sectionBgColor }}
    >
      {/* Container mô phỏng Margin 200px: 
        - mx-auto: căn giữa
        - max-w-7xl hoặc tương tự để giới hạn chiều rộng nội dung, tạo lề lớn 
        - px-5 (20px) cho padding nhỏ 2 bên trên màn hình di động.
      */}
      <div className="container mx-auto px-5 lg:max-w-[calc(100%-400px)]"> 
        
        {/* Tiêu đề Section */}
        <h2 
          className="text-3xl sm:text-4xl font-bold mb-10 md:mb-12 lg:mb-16"
          style={{ color: '#32403B' }} // Sử dụng màu text chính
        >
          My Skills & Expertise
        </h2>

        {/* Grid chứa các CardSkill:
          - Đã chỉnh sửa 'gap-8' thành 'gap-10' (40px) theo yêu cầu 2.
        */}
        <div className="grid gap-10 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          {skillData.map((skill, index) => (
            <CardSkill
              key={index}
              iconPath={skill.iconPath}
              title={skill.title}
              skills={skill.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsExpertise;