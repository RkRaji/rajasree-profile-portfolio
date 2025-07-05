
import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  
  const banners = [
    {
      title: "Innovative Technology Leader",
      subtitle: "Driving digital transformation across industries",
      gradient: "from-blue-600 to-purple-600"
    },
    {
      title: "Strategic Visionary",
      subtitle: "Shaping the future through thoughtful leadership",
      gradient: "from-purple-600 to-pink-600"
    },
    {
      title: "Award-Winning Professional",
      subtitle: "Recognized for excellence in innovation and impact",
      gradient: "from-pink-600 to-orange-600"
    }
  ];
  
  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, []);
  
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };
  
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient that changes */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${banners[currentBanner].gradient} transition-all duration-1000 ease-in-out`}
      />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000" />
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Main introduction with staggered animation */}
        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Excellence in
            <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Innovation
            </span>
          </h1>
        </div>
        
        {/* Rotating banner content */}
        <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="min-h-[120px] flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3 transition-all duration-500">
              {banners[currentBanner].title}
            </h2>
            <p className="text-lg md:text-xl text-white/90 transition-all duration-500">
              {banners[currentBanner].subtitle}
            </p>
          </div>
        </div>
        
        {/* Profile intro */}
        <div className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            A dedicated professional committed to pushing boundaries and creating meaningful impact 
            through technology, leadership, and strategic innovation.
          </p>
        </div>
        
        {/* Scroll indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button 
            onClick={scrollToContent}
            className="text-white/70 hover:text-white transition-colors duration-300 animate-bounce"
          >
            <ChevronDown className="w-8 h-8" />
          </button>
        </div>
      </div>
      
      {/* Banner indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBanner(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentBanner ? 'bg-white' : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
