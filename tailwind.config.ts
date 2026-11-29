import type {Config} from "tailwindcss";

export default {
    darkMode: ["class"],
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            padding: {
                "default": "3rem"
            },
            screens: {
                "xs": "375px",
            },
            gridTemplateColumns: {
                // minmax: auf Handys schmaler als 355 px schrumpfen die Spalten, statt über den Rand zu ragen
                "xs": "repeat(12, minmax(0, 20px))",
                "s": "repeat(12, minmax(0, 25px))",
                "md": "repeat(12, 45px)",
                "lg": "repeat(12, 64px)",
                "xl": "repeat(12, 82px)",
            },
            colors: {
                'primary': '#0C241D',
                'light': '#F1EEE3',
                "light-sub": "#D8D0BC",
                  'gold': '#D1BC98',
                  'gold-dark': '#9A7148',
                  // Champagner/Sand: Grundfarbe der hellen Bereiche
                  'sand': '#E7DDCD',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                // primary: {
                // 	DEFAULT: 'hsl(var(--primary))',
                // 	foreground: 'hsl(var(--primary-foreground))'
                // },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))'
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                chart: {
                    '1': 'hsl(var(--chart-1))',
                    '2': 'hsl(var(--chart-2))',
                    '3': 'hsl(var(--chart-3))',
                    '4': 'hsl(var(--chart-4))',
                    '5': 'hsl(var(--chart-5))'
                }
            },
            keyframes: {
                float: {
                    "0%, 100%": {transform: "translateY(0)"},
                    "50%": {transform: "translateY(-10px)"},
                },
            },
            animation: {
                float: "float 6s ease-in-out infinite",
                "spin-slow": "spin 60s linear infinite",
                "spin-slower": "spin 90s linear infinite reverse",
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            }
        }
    },
    plugins: [require("tailwindcss-animate")],
} satisfies Config;
