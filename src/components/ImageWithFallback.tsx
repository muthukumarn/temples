import React, { useState } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({ 
  src, 
  alt, 
  fallbackSrc = 'https://images.unsplash.com/photo-1544833058-e70f9ca25c17?auto=format&fit=crop&q=80&w=800',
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
