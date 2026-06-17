import { useEffect, useState } from 'react';

interface TransparentLogoProps {
  src: string;
  alt: string;
  className?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

export default function TransparentLogo({ src, alt, className = '', referrerPolicy }: TransparentLogoProps) {
  const [processedSrc, setProcessedSrc] = useState<string>('');

  useEffect(() => {
    const img = new Image();
    // Allow cross-origin processing if needed
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setProcessedSrc(src);
        return;
      }

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // We want to make the white background transparent.
      // Let's iterate through every pixel and modify the alpha channel
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Is the pixel white or close to white?
        // We can check if it exceeds a high brightness threshold
        const threshold = 245; 
        if (r >= threshold && g >= threshold && b >= threshold) {
          // Make it fully transparent
          data[i + 3] = 0;
        } else {
          // Smooth the transitions at the border (anti-aliasing feathering)
          // For pixels that are almost white, we can assign proportional transparency
          const minVal = Math.min(r, g, b);
          if (minVal > 225) {
            const diff = 255 - minVal; // 0 to 30
            // If diff is larger, it's further from pure white, so more opaque
            const opacity = (diff / 30) * 255;
            if (opacity < data[i + 3]) {
              data[i + 3] = opacity;
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      try {
        setProcessedSrc(canvas.toDataURL('image/png'));
      } catch (err) {
        console.error('Error generating transparent logo:', err);
        setProcessedSrc(src);
      }
    };

    img.onerror = () => {
      setProcessedSrc(src);
    };

    img.src = src;
  }, [src]);

  // Render transparent spacer until background processing is complete
  return (
    <img 
      src={processedSrc || "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"} 
      alt={alt} 
      className={className} 
      referrerPolicy={referrerPolicy}
      style={{
        // Add a clean transition so it doesn't flicker when shifting from transparent to processed PNG
        transition: 'opacity 0.3s ease-in-out',
        opacity: processedSrc ? 1 : 0
      }}
    />
  );
}
