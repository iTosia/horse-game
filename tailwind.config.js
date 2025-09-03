/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "white-1": '#ffffff',
        "white-2": '#e3f2fd',
        "white-3": '#f8fff8',
        "white-4": '#e8f5e9',
        "red-1": '#e64a19',
        "blue-1": '#007bff',
        "blue-2": '#1976d2',
        "grey-1": '#f5f5f5',
        "grey-2": '#6c757d',
        "grey-3": '#999',
        "grey-4": '#f0f0f0',
        "grey-5": '#757575',
        "grey-6": '#eee',
        "grey-7": '#e0e0e0',
        "grey-8": '#eee',
        "green-1": '#2e7d32',
        "green-2": '#4caf50',
      },
    },
  },
  plugins: [],
}

