/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // Enables dark mode using a class

  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
           'max-3xl': { max: '1920px' }
           },
      fontFamily: {
        customFamily: ["Lexend Deca, Arial, sans-serif"],
        lexendDeca: ['"Lexend Deca"', "sans-serif"],
      },
      colors: {
        primary: "#3872FA", // Customize with your primary color
        borderColor: "#EAEAEA", // Customize with your secondary color
        subtitle: "rgb(102 102 102)",
        saveBtn: "#A3A3A3",
        labelColor: "#484848",
        darkPrimaryFontColor: "#595959",
        inputBorder:"#e3e3e3",  //Currently Apllied on New Styled Inputs
        hoverBorder:"#111111",  //Currently Apllied on New Styled Inputs
        hintGray:"#A3A3A3"
      },
       placeholderColor: {
        // 👇 Custom placeholder colors
        light: "#a3a3a3",
        dark: "#595959",
        
      },
      borderRadius: {
        inputBorder: "3px", // Now you can use `rounded-custom`
        defaultCorner:"5px"
      },
      fontSize: {
        "custom-xl": "1.75rem",
        "custom-xl": "1.5rem",
        "custom-lg": "1.125rem", // Custom font size
        "custom-sm": "0.875rem",
        "custom-22px": "1.375rem",
      },
      fontWeight: {
        "custom-800": "800",
        "custom-700": "700",
        "custom-600": "600",
        "custom-500": "500", // Custom font weight
        "custom-400": "400",
        "custom-300": "300",
        "custom-200": "200",
        "custom-100": "100",
      },
      lineHeight: {
        "custom-line-xxl": "2rem",
        "custom-line-xl": "1.75rem", // Custom line height
        "custom-line-md": "1.25rem",
      },
      backgroundColor: {
        grayBg: "rgb(31 31 31)",
        primaryBg: "#111111",
      },
boxShadow:{
 shadowDefault: "0px 0px 4px 0px #00000040"
},
      keyframes: {
        blinkOnce: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        dropdownOpen: {
          "0%": { opacity: 0, transform: "scaleY(0.95)" },
          "100%": { opacity: 1, transform: "scaleY(1)" },
        },
      },
      animation: {
        blinkOnce: "blinkOnce 0.6s ease-in-out",
        dropdown: "dropdownOpen 0.2s ease-out forwards",
      },
    },
  },
  plugins: [],
};
              
