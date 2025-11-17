import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
	variable: "--font-sans",
	subsets: ["latin"],
	display: "swap",
	weight: ["300", "400", "500", "600", "700", "800"],
});
// Use Barlow for headings as well to match Figma
const barlowDisplay = Barlow({
	variable: "--font-display",
	subsets: ["latin"],
	display: "swap",
	weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
	title: {
		default: "Đào Portfolio",
		template: "%s | Đào Portfolio",
	},
	description: "Personal portfolio for Đào showcasing projects, skills, and experience.",
	metadataBase: new URL("https://example.com"),
	keywords: ["Đào", "Portfolio", "Frontend", "Next.js", "Tailwind CSS"],
	authors: [{ name: "Đào" }],
	openGraph: {
		title: "Đào Portfolio",
		description: "Personal portfolio for Đào showcasing projects, skills, and experience.",
		url: "https://example.com",
		siteName: "Đào Portfolio",
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Đào Portfolio",
		description: "Personal portfolio for Đào showcasing projects, skills, and experience.",
		creator: "@your_handle",
	},
	icons: {
		icon: "/favicon.ico",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={`${barlow.variable} ${barlowDisplay.variable} antialiased`}>
				{children}
			</body>
		</html>
	);
}
