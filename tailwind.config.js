const { heroui } = require('@heroui/react');

/** @type {import('tailwindcss').Config} */
module.exports = {
   content: [
      './index.html',
      './src/**/*.{js,ts,jsx,tsx,mdx}',
      './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
   ],
   theme: {
      extend: {
         fontFamily: {
            sans: ['Poppins', 'sans-serif'],
         },
         colors: {
            primary: '#E48E26FF',
            secondary: '#1a1c1e',
            background: '#FBF8F1FF',
         },
         borderRadius: {
            lg: 'var(--radius)',
            md: 'calc(var(--radius) - 2px)',
            sm: 'calc(var(--radius) - 4px)',
         },
      },
   },
   darkMode: 'class',
   plugins: [heroui()],
};
