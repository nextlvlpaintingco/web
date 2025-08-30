// Deployment-ready package for Next Level Painting website
// This includes package.json, index.js, and all required files for Vercel/Netlify

// package.json
{
  "name": "next-level-painting-website",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "framer-motion": "^10.12.16",
    "lucide-react": "^0.277.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "browserslist": {
    "production": [">0.2%", "not dead", "not op_mini all"],
    "development": ["last 1 chrome version", "last 1 firefox version", "last 1 safari version"]
  }
}

// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Website from './Website';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Website />);

// index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Next Level Painting</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>

// Tailwind setup
// Install Tailwind via npm and create tailwind.config.js
// npm install -D tailwindcss postcss autoprefixer
// npx tailwindcss init

// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: { extend: {} },
  plugins: [],
};

// index.css
@tailwind base;
@tailwind components;
@tailwind utilities;

// Place your Website.js code in src/Website.js
// Make sure your logo is in public/images/next-level-painting-logo.png
