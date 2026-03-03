import { useEffect, useRef, useState } from 'react';
import { Leaf, TrendingUp, Heart, ArrowRight } from 'lucide-react';

export function Features() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Leaf,
      title: 'Moda con Propósito',
      subtitle: 'Slow Fashion',
      description: 'Creemos en la moda consciente. Piezas limitadas, estilo eterno. Cada prenda cuenta una historia de sostenibilidad.',
      color: 'from-green-400 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50',
      darkBgColor: 'from-green-950/30 to-emerald-950/30',
    },
    {
      icon: TrendingUp,
      title: 'Tendencia',
      subtitle: 'Tendencia al alcance',
      description: 'Tendencia al alcance de tu estilo. Sin intermediarios, solo calidad. Las últimas modas directamente para ti.',
      color: 'from-pink-400 to-rose-500',
      bgColor: 'from-pink-50 to-rose-50',
      darkBgColor: 'from-pink-950/30 to-rose-950/30',
    },
    {
      icon: Heart,
      title: 'Asesoría Real',
      subtitle: 'Viste la confianza',
      description: 'Cada prenda, una historia. Atención personalizada para que encuentres tu look perfecto. Estamos aquí para ayudarte.',
      color: 'from-purple-400 to-indigo-500',
      bgColor: 'from-purple-50 to-indigo-50',
      darkBgColor: 'from-purple-950/30 to-indigo-950/30',
    },
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-24 bg-white dark:bg-gray-900 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-pink-100/50 dark:bg-pink-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-100/50 dark:bg-purple-900/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 text-pink-600 dark:text-pink-400 text-sm font-medium mb-4">
            ¿Por qué elegirnos?
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Nuestra Esencia
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Descubre lo que nos hace diferentes y por qué miles de personas confían en nosotros
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative p-8 rounded-3xl bg-gradient-to-br ${feature.bgColor} dark:${feature.darkBgColor} border border-gray-100 dark:border-gray-800 hover:shadow-2xl hover:shadow-${feature.color.split('-')[1]}-500/10 transition-all duration-700 hover:-translate-y-2 overflow-hidden ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:${feature.color} transition-all duration-300">
                {feature.title}
              </h3>
              <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r ${feature.color} mb-4 uppercase tracking-wider">
                {feature.subtitle}
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {feature.description}
              </p>

              {/* Learn more link */}
              <button className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400 group-hover:text-pink-500 dark:group-hover:text-pink-400 transition-colors">
                <span>Saber más</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Decorative corner */}
              <div className={`absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r ${feature.color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
