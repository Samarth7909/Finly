/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.ejs", // include your EJS templates
  ],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
};
