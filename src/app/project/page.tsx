import Image from "next/image";
import { Inter } from "next/font/google";

// --- IMPORTS MỚI ---
import { Navbar } from "@/components/Navbar"; // Giả định Navbar nằm trong src/components
import { Footer } from "@/components/Footer"; // Giả định Footer nằm trong src/components
// -------------------

// Import sections and components
import About from "@/sections/Hero_Pageproject"; 
import Projects from "@/sections/ProjectDisplay_Pageproject";
// ContactButton thường chỉ là một nút, không phải là một section, nên ta giữ nguyên import
import Button from "@/components/Button"; 

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    // Đảm bảo main là flex-col để các thành phần xếp chồng lên nhau
    <main className={`flex min-h-screen flex-col items-center justify-between ${inter.className}`}>
      
            {/* 1. RENDER NAVBAR (Luôn ở đầu trang) */}
            <Navbar />
            
            {/* 2. RENDER CÁC SECTION CHÍNH */}
            <div className="flex flex-col items-center w-full">
                {/* Hero section */}
                <About /> 
                {/* Projects section */}
                <Projects/> 
                
                {/* Contact component (nếu nó là một section độc lập) */}
                {/* Nếu Contact chỉ là nút, hãy bỏ qua dòng này */}
                {/* <ContactSection /> */} 
            </div>

            {/* 3. RENDER FOOTER (Luôn ở cuối trang) */}
            {/* Gắn ID="footer" để Navbar có thể cuộn đến nó */}
            <div id="footer" className="w-full">
                <Footer />
            </div>

    </main>
  );
}