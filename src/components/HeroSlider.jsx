import { useEffect, useState, useRef } from 'react';

export default function HeroSlider({ images = [], interval = 3500 }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!images || images.length === 0) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(timerRef.current);
  }, [images, interval]);

  if (!images || images.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden">
      <div className="relative w-full" style={{ height: '24rem' }}>
        {/* Slides wrapper - horizontal sliding */}
        <div
          className="flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((src, i) => (
            <div key={i} className="w-full flex-shrink-0 h-full relative">
              <img src={src} alt={`hero-${i}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
            </div>
          ))}
        </div>

        {/* Overlay content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="rounded-lg p-6 md:p-10 text-white">
              <h1 className="text-3xl md:text-5xl font-bold mb-3 animate-fade-up">Step Into Style</h1>
              <p className="mb-4 text-sm md:text-lg text-indigo-100 animate-fade-up delay-75">
                Discover premium shoes from top brands. Curated collections updated daily.
              </p>
              <div className="flex gap-3">
                <a href="/products" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded font-semibold">
                  Shop Now
                </a>
                <a href="/products" className="px-6 py-3 border border-white/30 rounded font-semibold bg-white/10">
                  Explore Deals
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={() => setIndex((index - 1 + images.length) % images.length)}
          aria-label="Previous"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/60 dark:bg-gray-800/60 p-2 rounded-full shadow hover:scale-105 transition"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button
          onClick={() => setIndex((index + 1) % images.length)}
          aria-label="Next"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/60 dark:bg-gray-800/60 p-2 rounded-full shadow hover:scale-105 transition"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>

        {/* Dots */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-4 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`w-3 h-3 rounded-full transition-all ${i === index ? 'bg-white' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
