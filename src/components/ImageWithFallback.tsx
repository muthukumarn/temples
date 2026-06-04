import React, { useState } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({ 
  src, 
  alt, 
  // Verified Wikimedia Commons image of Sarangapani Temple, Kumbakonam
  fallbackSrc = 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Kumbakonam-Sarangapani_Temple-WUS03048.jpg/800px-Kumbakonam-Sarangapani_Temple-WUS03048.jpg',
  className,
  ...props 
}) => {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <img 
        src={fallbackSrc} 
        alt={alt} 
        className={className} 
        {...props} 
      />
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      referrerPolicy="no-referrer"
      onError={() => {
        console.error(`Failed to load image: ${src}`);
        setError(true);
      }}
      {...props} 
    />
  );
};

export default ImageWithFallback;
