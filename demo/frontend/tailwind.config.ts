import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        'page': '#f0e9df',
        'cream': '#faf7f2',
        'porcelain': '#fdfcfa',
        'sand': '#e8dfd3',
        'khaki': '#ddd2c3',
        
        // Text hierarchy
        'espresso': '#1e120b',
        'chocolate': '#3a2519',
        'tobacco': '#5c4033',
        'cognac': '#8b6f56',
        'dune': '#ab9680',
        'flax': '#c4b49e',
        'bisque': '#d8cbba',
        
        // Borders
        'rule': '#ece5da',
        'border': '#ddd2c3',
        'edge': '#c9bba8',
        'camel': '#b8a08a',
        'teak': '#6b4c36',
        
        // Accent
        'umber': '#3a2519',
        'walnut': '#4d3322',
        
        // Semantic
        'moss': '#5d6b4c',
        'patina': '#8f7234',
        'claret': '#7d3f33',
      },
      fontFamily: {
        serif: ['"Times New Roman"', '"Georgia"', '"Garamond"', 'serif'],
        mono: ['"SF Mono"', '"Menlo"', '"Monaco"', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;

