import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const carouselImages = [
  "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1920&q=80",
  "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=80",
  "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=1920&q=80",
  "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=1920&q=80",
  "https://images.pexels.com/photos/34649354/pexels-photo-34649354.jpeg",
];

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[400px] overflow-hidden">
      {carouselImages.map((image, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            index === currentIndex ? "opacity-100" : "opacity-0"
          )}
        >
          <img
            src={image}
            alt={`Football betting ${index + 1}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        </div>
      ))}

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              index === currentIndex
                ? "bg-white w-8"
                : "bg-white/50 hover:bg-white/75"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
