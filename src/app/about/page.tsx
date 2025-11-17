import { Inter } from "next/font/google";

// --- IMPORTS CHUNG ---
import { Navbar } from "@/components/Navbar"; 
import { Footer } from "@/components/Footer"; 
// --------------------

// ⭐ IMPORT SECTION CHO TRANG ABOUT 
import { Hero_Aboutpage } from "@/sections/Hero_Aboutpage"; 

// ⭐ IMPORT SECTION SKILLS_EXPERTISE MỚI (Giả định path alias: @/sections/Skills_Expertise)
// Dựa trên đường dẫn vật lý: C:\Users\hi\Downloads\NoCode_LowCode\dao-portfolio\sections\Skills_Expertise.tsx
import SkillsExpertise from "@/sections/Skills_Expertise"; 

const inter = Inter({ subsets: ["latin"] });

/**
 * Trang About (Route: /about)
 */
export default function AboutPage() {
  return (
    // Sử dụng class name tương tự như file page.tsx gốc
    <main className={`flex min-h-screen flex-col items-center justify-between ${inter.className}`}>
      
            {/* 1. RENDER NAVBAR (Với các liên kết đã hoạt động) */}
            <Navbar />
            
            {/* 2. RENDER HERO SECTION CHO TRANG ABOUT */}
            <div className="w-full">
                <Hero_Aboutpage />
            </div>
           
            {/* ⭐ 3. RENDER SECTION SKILLS & EXPERTISE MỚI ⭐ */}
            {/* Đặt nó ngay sau Hero Section */}
            <div className="w-full">
                <SkillsExpertise /> 
            </div>

            {/* 4. RENDER FOOTER (Đã gắn ID="footer") */}
            <div id="footer" className="w-full">
                <Footer />
            </div>

    </main>
  );
}