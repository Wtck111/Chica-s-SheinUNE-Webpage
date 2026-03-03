import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, ShoppingBag, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-purple-950">
      {/* Animated Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating circles */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-pink-200/30 dark:bg-pink-900/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 dark:bg-purple-900/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full animate-bounce"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: '3s',
            }}
          />
        ))}
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-pink-200 dark:border-pink-800 shadow-lg">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Nueva Colección 2026
              </span>
            </div>

            {/* Main Title */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent animate-gradient">
                  Chic@s Shein
                </span>
                <br />
                <span className="text-gray-900 dark:text-white relative">
                  UNE
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                    <path d="M0 4C50 0 150 8 200 4" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ec4899"/>
                        <stop offset="100%" stopColor="#8b5cf6"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-xl">
                Moda con esencia. Estilo sin límites.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3">
              {['Piezas únicas', 'Atención única', 'Tu estilo, tu regla', 'Moda que te representa'].map((tag, i) => (
                <span 
                  key={i}
                  className="px-4 py-2 bg-white/90 dark:bg-gray-800/90 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-default border border-gray-100 dark:border-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
              <Button
                onClick={() => onNavigate('products')}
                className="group relative overflow-hidden bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl hover:shadow-pink-500/25 transition-all duration-500"
              >
                <span className="relative z-10 flex items-center">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Ver Productos
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Button>
              <Button
                onClick={() => onNavigate('contact')}
                variant="outline"
                className="px-8 py-6 text-lg rounded-full border-2 border-gray-300 dark:border-gray-700 hover:border-pink-500 dark:hover:border-pink-400 hover:bg-pink-50 dark:hover:bg-pink-950/30 transition-all duration-300"
              >
                <Heart className="w-5 h-5 mr-2 text-pink-500" />
                Contáctanos
              </Button>
            </div>
          </div>

          {/* Right Content - Decorative */}
          <div className={`hidden lg:flex items-center justify-center transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              {/* Main circle */}
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 opacity-20 animate-pulse" />
              
              {/* Inner circles */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-60 h-60 rounded-full bg-gradient-to-br from-pink-300 via-purple-400 to-indigo-500 opacity-30 animate-pulse" style={{ animationDelay: '0.3s' }} />
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-pink-200 via-purple-300 to-indigo-400 opacity-40 animate-pulse" style={{ animationDelay: '0.6s' }} />
              </div>

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-2xl bg-white dark:bg-gray-800 shadow-2xl flex items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-500">
                  <ShoppingBag className="w-12 h-12 text-pink-500" />
                </div>
              </div>

              {/* Floating badges */}
 <div className="absolute -top-4 -right-4 px-4 py-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
                <span className="text-sm font-bold text-pink-500">Nuevo</span>
              </div>
              
              <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg animate-bounce" style={{ animationDuration: '3s', animationDelay: '1.5s' }}>
                <span className="text-sm font-bold text-purple-500">Trend</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-gray-400 dark:border-gray-600 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-gray-400 dark:bg-gray-600 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
