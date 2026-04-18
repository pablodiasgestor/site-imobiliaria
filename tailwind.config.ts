import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                ivory: "#F6F3EE",
                warm: "#FBF8F4",
                sand: "#E8E0D4",
                stone: "#CFC4B4",
                charcoal: "#1E1E1B",
                oliveDeep: "#2B3028",
                graphite: "#3B3D38",
                bronze: "#9C7B52",
                oliveLuxe: "#5B6654",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                serif: ["Cormorant Garamond", "serif"],
            },
            maxWidth: {
                site: "1440px",
                content: "1320px",
            },
            boxShadow: {
                subtle: "0 10px 30px rgba(30, 30, 27, 0.06)",
            },
            borderRadius: {
                xl2: "1.25rem",
            },
        },
    },
    plugins: [],
};

export default config;