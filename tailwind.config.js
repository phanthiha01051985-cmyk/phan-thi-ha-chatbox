/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        aurora: {
          purple: "#8B5CF6",
          pink: "#EC4899",
          cyan: "#06B6D4",
          blue: "#3B82F6",
        },
      },
    },
  },
}
