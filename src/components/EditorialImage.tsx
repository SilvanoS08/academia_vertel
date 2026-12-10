import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  fallbackTitle = 'VÉRTICE',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#181B22] via-[#12141A] to-[#0C0D10] text-[#A1A6B0] ${aspectClass} ${className}`}
      >
        <Dumbbell className="h-8 w-8 text-[#C8F135]/70 mb-3" aria-hidden="true" />
        <span className="font-display text-lg uppercase tracking-wider text-[#F4F5F7]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#15171C] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
