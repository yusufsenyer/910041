/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: "#D32F2F",
                "primary-dark": "#C62828",
                "app-bg": "#F5F5F5",
            },
            fontFamily: {
                // Native fonts handling
            }
        },
    },
    plugins: [],
}
