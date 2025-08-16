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
        'shadow4': '0 0 10px 0 #000',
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
        'Inter' : ['Inter'],
        'BYekan':['BYekan'],
        'BSinaBold': ['BSinaBold'],
        'BYagutBold': ['BYagutBold'],
        'MjBeirutLight' : ['MjBeirutLight'],

      },
      backgroundImage: {
        'hero-baner': "url('src/assets/images/herobaner.png')",
        'categoryimgfight' : "url('src/assets/images/Rectangle40.png')",
        'categoryimgpants' : "url('src/assets/images/Rectangle38.png')",
        'categoryimgbuilding' : "url('src/assets/images/Rectangle39.png')",
      },

    },
  },
<<<<<<< HEAD
  plugins: [],
=======
  plugins: [

  ],
>>>>>>> 3e47cec548bf5d72029122db98c936e93f9acb82
}