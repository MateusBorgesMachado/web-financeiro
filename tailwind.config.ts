import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    
    "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // TODO Substitua pelos HEX reais do APP
        brand: {
          DEFAULT: '#10b981', // Verde principal do seu app
          dark: '#047857',
        },
        expense: '#ef4444', // Vermelho para gastos
        income: '#3b82f6', // Azul ou Verde para entradas
      },
    },
  },
  plugins: [],
};

export default config;