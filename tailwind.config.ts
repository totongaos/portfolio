import type { Config } from "tailwindcss";

export default {
	content: [
		"./src/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./sections/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				background: "var(--background)",
				foreground: "var(--foreground)",
				brand: {
					primary: "var(--brand-primary)",
					secondary: "var(--brand-secondary)",
					accent: "var(--brand-accent)",
					muted: "var(--brand-muted)",
				},
			},
			fontFamily: {
				sans: ["var(--font-sans)"],
				display: ["var(--font-display)"],
			},
			fontSize: {
				h1: ["64px", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
				h2: ["44px", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
				h3: ["28px", { lineHeight: "1.3" }],
				h4: ["24px", { lineHeight: "1.35" }],
				body1: ["20px", { lineHeight: "1.6" }],
			},
			borderRadius: {
				s: "8px",
				l: "20px",
			},
		},
	},
	plugins: [],
} satisfies Config;
