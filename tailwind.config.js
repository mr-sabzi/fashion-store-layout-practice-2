/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'boxshadow1': '0 2px 33.5px 0 #00000040',
        'shadow2': '0 10px 32px 0 #00000040',
        'shadow3': '0 0 10px 0 #00000033',
      },
      colors: {
        "yellowc": "#F0C400",
        "goldc1": "#948A676B",
        "khakestary": "#282828",
        "white1/4": "#FFFFFF40",
        "whit2/3": "#FFFFFFB2",
        "bluec1": "#1E44C9"
      },
      fontFamily: {
        'vazir': ["vazir"],
        'yekan': ['yekan'],
        'Iraniansans': ['Iraniansans'],
        'Inter' : ['Inter']

      },
      backgroundImage: {
        'hero-baner': "url('src/assets/images/herobaner.png')",
      },

    },
  },
  plugins: [],
}