/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            colors: {
                cyan: { DEFAULT: '#00FBFA', dark: '#00d4d3' },
                navy: { DEFAULT: '#12273A' },
                blue: { DEFAULT: '#1C4066' },
                gray: { DEFAULT: '#BDBDBC' },
            },
            fontFamily: {
                display: ['Montserrat', 'sans-serif'],
                body: ['Lato', 'sans-serif'],
            },
            clipPath: {
                notch: 'polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))',
                'notch-sm': 'polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))',
            },
        },
    },
    plugins: [],
}