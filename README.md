# Michael's Portfolio

A highly animated and interactive portfolio website built with React, GSAP, and Three.js.

## Features

- **Animated Loader**: Counter from 0% to 100% with progress bar
- **Interactive Background**: Three.js dotted surface animation in the hero section
- **GSAP Scroll Animations**: Smooth scroll-triggered animations throughout
- **Modern Design**: Black background with lemon green highlights and white text

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Technologies Used

- React 18
- GSAP 3.12+ (with ScrollTrigger plugin)
- Three.js
- CSS3

## Color Scheme

- Background: `#000000` (Black)
- Highlight: `#CCFF00` (Lemon Green)
- Text: `#FFFFFF` (White)

## Project Structure

```
src/
  components/
    Loader.jsx          # Loading screen with counter
    DottedSurface.jsx   # Three.js interactive background
    Hero.jsx            # Hero section component
  App.js               # Main app component
  index.js             # Entry point
```
