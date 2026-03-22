/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#1f2130',
                    dark: '#171820',
                    light: '#2a2d40',
                },
                gold: {
                    DEFAULT: '#d8b595',
                    light: '#e5c9ad',
                    dark: '#c49f7d',
                },
                beige: {
                    DEFAULT: '#f8f5f2',
                    light: '#ffffff',
                    dark: '#ebe6e0',
                },
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'luxury': '0 10px 40px rgba(0, 0, 0, 0.1)',
                'luxury-lg': '0 20px 60px rgba(0, 0, 0, 0.15)',
            },
        },
    },
    plugins: [],
}
