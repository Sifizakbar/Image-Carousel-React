# Image Carousel using React.

## AIM

To create an Image Carousel application using React with Previous and Next navigation buttons and automatic image rotation.

## DESCRIPTION

This project demonstrates an Image Carousel developed using React. It allows users to navigate through multiple images using Previous and Next buttons. The images also change automatically at regular intervals.

## CONCEPTS USED

- React Components
- useState Hook
- useEffect Hook
- Event Handling
- setInterval()
- clearInterval()

## FEATURES

- Displays multiple images.
- Previous button to view the previous image.
- Next button to view the next image.
- Automatically changes images every 3 seconds.
- Circular navigation between images.

## PROGRAM 
App.js
```

import React from 'react';
import Carousel from './Carousel';

function App() {
  return (
    <div>
      <Carousel />
    </div>
  );
}

export default App;

```
Carousel.js
```

import React, { useState, useEffect } from 'react';

function Carousel() {

  // List of images
  const images = [
    "https://picsum.photos/id/1015/600/300",
    "https://picsum.photos/id/1016/600/300",
    "https://picsum.photos/id/1018/600/300",
    "https://picsum.photos/id/1020/600/300"
  ];

  // State to store the current image index
  const [currentIndex, setCurrentIndex] = useState(0);

  // Function to display the next image
  const nextImage = () => {
    setCurrentIndex((currentIndex + 1) % images.length);
  };

  // Function to display the previous image
  const prevImage = () => {
    setCurrentIndex(
      (currentIndex - 1 + images.length) % images.length
    );
  };

  // Automatic image rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex =>
        (prevIndex + 1) % images.length
      );
    }, 3000);

    // Clear interval when component is removed
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div>
      <h2>Image Carousel</h2>

      <img
        src={images[currentIndex]}
        alt="Carousel"
        width="600"
        height="300"
      />

      <br /><br />

      <button onClick={prevImage}>Previous</button>

      <button onClick={nextImage}>Next</button>
    </div>
  );
}

export default Carousel;


```
## OUTPUT

![alt text](image.png)

## HOW TO RUN

1. Clone this repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/Image-Carousel-React.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Image-Carousel-React
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000` in your browser.

## RESULT

Thus, an Image Carousel application using React was successfully developed and executed with Previous, Next, and automatic image navigation features.
