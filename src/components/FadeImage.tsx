import { useState, useEffect, useRef } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "../lib/utils";

export function FadeImage({ className, src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || "Image unavailable"}
        className={cn(
          "flex flex-col items-center justify-center gap-2 bg-ink/5 text-ink-light p-6 text-center",
          className
        )}
      >
        <ImageOff className="h-6 w-6 opacity-50" />
        {alt && <span className="text-xs font-medium max-w-xs">{alt}</span>}
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={cn(
        "transition-all duration-700 ease-out",
        isLoaded ? "opacity-100 blur-0" : "opacity-0 blur-md",
        className
      )}
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
