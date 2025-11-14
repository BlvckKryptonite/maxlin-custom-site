import { useState, useEffect } from 'react';
import { ArrowRight, Play, Shield, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "Experience Excellence in Every Service",
      subtitle: "From commercial cleaning to pest control - we deliver comprehensive solutions",
      image: "/lovable-uploads/336c835b-dcab-49b7-8746-1b2c121c6eb8.png",
      mobileImage: "/lovable-uploads/mobile-hero-1.jpg"
    },
    {
      title: "Your Trusted Hygiene Partner",
      subtitle: "Professional cleaning and hygiene solutions across Zambia with over 18 years of excellence",
      image: "/lovable-uploads/hero-team.jpg"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[70vh] md:min-h-[90vh] flex items-center overflow-hidden pb-8 md:pb-12">
      {/* Background Images */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          {/* Desktop Image */}
          <img 
            src={slide.image} 
            alt="Professional cleaning service"
            className="hidden md:block w-full h-full object-cover object-center"
            style={{ objectPosition: index === 1 ? 'center 20%' : 'center' }}
          />
          {/* Mobile Image */}
          <img 
            src={slide.mobileImage || slide.image} 
            alt="Professional cleaning service"
            className="md:hidden w-full h-full object-cover object-center"
          />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              {heroSlides[currentSlide].subtitle}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 md:mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {currentSlide === 0 && (
              <Button 
                onClick={() => scrollToSection('#services')}
                className="btn-hero-primary text-sm sm:text-lg px-6 sm:px-8 py-3 sm:py-6 h-auto w-auto mx-auto sm:mx-0"
              >
                Our Services
                <Play className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
              </Button>
            )}
            {currentSlide === 1 && (
              <Button 
                onClick={() => scrollToSection('#contact')}
                className="btn-hero-primary text-sm sm:text-lg px-6 sm:px-8 py-3 sm:py-6 h-auto w-auto mx-auto sm:mx-0"
              >
                Get a Quote
                <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
              </Button>
            )}
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-6 md:gap-8 max-w-3xl mx-auto overflow-x-auto pb-2 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-center flex-shrink-0">
              <div className="inline-flex items-center justify-center w-12 sm:w-16 h-12 sm:h-16 bg-white/10 backdrop-blur-sm rounded-full mb-2 sm:mb-4">
                <Award className="h-6 sm:h-8 w-6 sm:w-8" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold">18+</div>
              <div className="text-white/80 text-sm sm:text-base whitespace-nowrap">Years Experience</div>
            </div>
            <div className="text-center flex-shrink-0">
              <div className="inline-flex items-center justify-center w-12 sm:w-16 h-12 sm:h-16 bg-white/10 backdrop-blur-sm rounded-full mb-2 sm:mb-4">
                <Users className="h-6 sm:h-8 w-6 sm:w-8" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold">500+</div>
              <div className="text-white/80 text-sm sm:text-base whitespace-nowrap">Happy Clients</div>
            </div>
            <div className="text-center flex-shrink-0">
              <div className="inline-flex items-center justify-center w-12 sm:w-16 h-12 sm:h-16 bg-white/10 backdrop-blur-sm rounded-full mb-2 sm:mb-4">
                <Shield className="h-6 sm:h-8 w-6 sm:w-8" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold">100%</div>
              <div className="text-white/80 text-sm sm:text-base whitespace-nowrap">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};