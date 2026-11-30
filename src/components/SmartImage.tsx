import React, { useState, useEffect } from 'react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  localSrc: string;
  fallbackSrc: string;
}

/**
 * Loads local image from /public/assets/... first.
 * Automatically falls back to the remote high-res image until you upload your local photo.
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  localSrc,
  fallbackSrc,
  alt,
  ...rest
}) => {
  const [src, setSrc] = useState(localSrc);

  useEffect(() => {
    setSrc(localSrc);
  }, [localSrc]);

  return (
    <img
      src={src}
      alt={alt}
      onError={() => {
        if (src !== fallbackSrc) {
          setSrc(fallbackSrc);
        }
      }}
      {...rest}
    />
  );
};
