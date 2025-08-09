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
      },
      colors:{
        "yellowc":"#F0C400",
        "goldc1":"#948A676B"
      },
      fontFamily: {
        'vazir': ["vazir"]
      }
    },
  },
  plugins: [],
}