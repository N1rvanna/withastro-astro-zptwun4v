import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
  slug: string;
}

interface NewsCarouselProps {
  news: NewsItem[];
}

const NewsCarousel: React.FC<NewsCarouselProps> = ({ news }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Create extended array for infinite loop effect
  const extendedNews = [...news, ...news, ...news];
  const startIndex = news.length;
  const cardsVisible = 3; // Show 3 cards at once for better layout

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => prevIndex - 1);
  };

  const startAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      nextSlide();
    }, 4000);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (isAutoPlaying) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }

    return () => stopAutoPlay();
  }, [isAutoPlaying]);

  useEffect(() => {
    // Handle infinite loop reset
    if (currentIndex >= startIndex + news.length) {
      setTimeout(() => {
        setCurrentIndex(startIndex);
      }, 500);
    } else if (currentIndex < startIndex) {
      setTimeout(() => {
        setCurrentIndex(startIndex + news.length - 1);
      }, 500);
    }
  }, [currentIndex, news.length, startIndex]);

  const handleMouseEnter = () => {
    setIsAutoPlaying(false);
  };

  const handleMouseLeave = () => {
    setIsAutoPlaying(true);
  };

  return (
    <div 
      className="relative overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Carousel Container */}
      <div
        ref={carouselRef}
        className="flex transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateX(-${(currentIndex * 100) / cardsVisible}%)`,
          width: `${(extendedNews.length * 100) / cardsVisible}%`
        }}
      >
        {extendedNews.map((newsItem, index) => (
          <div
            key={`${newsItem.id}-${index}`}
            className="px-4 flex-shrink-0"
            style={{ width: `${100 / cardsVisible}%` }}
          >
            <Link
              to={`/news/${newsItem.slug}`}
              className="group block h-full"
            >
              <article className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                <div className="relative h-48 flex-shrink-0 overflow-hidden">
                  <img
                    src={newsItem.image}
                    alt={newsItem.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-teal-600 to-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                      {newsItem.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <Clock className="w-4 h-4 mr-2" />
                    {formatDate(newsItem.date)}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-teal-600 transition-colors leading-tight">
                    {newsItem.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow leading-relaxed">
                    {newsItem.excerpt}
                  </p>
                  <div className="mt-auto">
                    <div className="inline-flex items-center text-teal-600 hover:text-teal-700 font-semibold transition-colors text-sm group-hover:translate-x-1 transition-transform duration-300">
                      Leer más
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/95 backdrop-blur-sm text-gray-800 p-4 rounded-full shadow-xl hover:bg-white hover:scale-110 transition-all duration-300 z-10 border border-gray-200"
        aria-label="Noticia anterior"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/95 backdrop-blur-sm text-gray-800 p-4 rounded-full shadow-xl hover:bg-white hover:scale-110 transition-all duration-300 z-10 border border-gray-200"
        aria-label="Siguiente noticia"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="flex justify-center space-x-3 mt-8">
        {news.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(startIndex + index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              (currentIndex - startIndex) % news.length === index
                ? 'bg-gradient-to-r from-teal-600 to-blue-600 scale-125 shadow-lg'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Ir a noticia ${index + 1}`}
          />
        ))}
      </div>

      {/* Auto-play indicator */}
      <div className="absolute top-4 right-4 z-10">
        <div className={`w-3 h-3 rounded-full ${isAutoPlaying ? 'bg-green-500' : 'bg-gray-400'} animate-pulse shadow-lg`}></div>
      </div>

      {/* Responsive adjustments */}
      <style jsx>{`
        @media (max-width: 1280px) {
          .carousel-container {
            --cards-visible: 3;
          }
        }
        @media (max-width: 1024px) {
          .carousel-container {
            --cards-visible: 2;
          }
        }
        @media (max-width: 768px) {
          .carousel-container {
            --cards-visible: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default NewsCarousel;