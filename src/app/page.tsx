import Image from "next/image";
import { Inter } from "next/font/google";

// --- IMPORTS CHUNG ---
import { Navbar } from "@/components/Navbar"; 
import { Footer } from "@/components/Footer"; 
// -------------------

// ⭐ IMPORTS SECTION MỚI CHO HOME PAGE
import { Hero_Homepage } from "@/sections/Hero_Homepage"; 


const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    // Sử dụng class name tương tự như file page.tsx gốc
    <main className={`flex min-h-screen flex-col items-center justify-between ${inter.className}`}>
      
            {/* 1. RENDER NAVBAR */}
            <Navbar />
            
            {/* 2. RENDER CÁC SECTION CHÍNH CỦA HOME PAGE */}
            <div className="flex flex-col items-center w-full">
                
                {/* ⭐ THÊM HERO SECTION VÀO TRANG CHỦ */}
                <Hero_Homepage />

            </div>

            {/* 3. RENDER FOOTER */}
            <div id="footer" className="w-full">
                <Footer />
            </div>

    </main>
  );
}