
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
