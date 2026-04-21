import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "secondary-container": "#44474a",
        "secondary": "#e1e3e6",
        "surface-container-low": "#0d1320",
        "surface-bright": "#232c3e",
        "on-error": "#490006",
        "error-dim": "#d7383b",
        "surface-container-lowest": "#000000",
        "error-container": "#9f0519",
        "error": "#ff716c",
        "on-tertiary": "#290067",
        "inverse-on-surface": "#4f5563",
        "surface-tint": "#58bfff",
        "primary": "#58bfff",
        "on-primary-fixed": "#000d18",
        "primary-container": "#00b3fe",
        "surface-dim": "#080e19",
        "surface-container": "#131a27",
        "on-background": "#e0e5f6",
        "on-primary-container": "#002d44",
        "secondary-dim": "#d2d4d7",
        "tertiary-fixed": "#bda1ff",
        "surface": "#080e19",
        "tertiary-dim": "#874cff",
        "on-surface-variant": "#a6abba",
        "inverse-surface": "#f9f9ff",
        "inverse-primary": "#006592",
        "primary-fixed": "#00b3fe",
        "secondary-fixed": "#e1e3e6",
        "secondary-fixed-dim": "#d2d4d7",
        "primary-dim": "#00a8ee",
        "outline": "#707584",
        "on-secondary": "#4f5255",
        "on-secondary-fixed-variant": "#595c5e",
        "on-tertiary-fixed": "#1f0052",
        "tertiary-fixed-dim": "#b190ff",
        "surface-container-highest": "#1e2636",
        "on-primary": "#003854",
        "surface-container-high": "#18202f",
        "tertiary": "#ac89ff",
        "on-tertiary-fixed-variant": "#4700a7",
        "on-secondary-container": "#ced0d3",
        "background": "#080e19",
        "outline-variant": "#424855",
        "tertiary-container": "#7000ff",
        "on-error-container": "#ffa8a3",
        "on-secondary-fixed": "#3c4042",
        "on-surface": "#e0e5f6",
        "on-primary-fixed-variant": "#003751",
        "on-tertiary-container": "#f8f1ff",
        "primary-fixed-dim": "#00a5ea",
        "surface-variant": "#1e2636"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      fontFamily: {
        "headline": ["Space Grotesk", "sans-serif"],
        "body": ["Manrope", "sans-serif"],
        "label": ["Manrope", "sans-serif"]
      }
    },
  },
  plugins: [
    forms,
    containerQueries
  ],
}
