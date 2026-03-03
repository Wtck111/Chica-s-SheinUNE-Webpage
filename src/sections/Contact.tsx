import { Phone, MessageCircle, MapPin, User } from 'lucide-react';

export function Contact() {
  const contacts = [
    {
      icon: User,
      label: 'Ernesto',
      value: '+53 58472238',
      href: 'tel:+5358472238',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: User,
      label: 'Gladys',
      value: '+53 53848949',
      href: 'tel:+5353848949',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Escríbenos',
      href: 'https://wa.me/5358472238',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: 'Universidad Nacional Experimental',
      href: '#',
      color: 'from-purple-500 to-violet-500',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-pink-950/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-pink-200/20 dark:bg-pink-900/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 mb-6 shadow-lg shadow-pink-500/25">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Contáctanos
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            ¿Tienes preguntas? Estamos aquí para ayudarte. Comunícate directamente con nosotros.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((contact, index) => (
            <a
              key={index}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group relative p-6 rounded-2xl bg-white dark:bg-gray-800/80 backdrop-blur-sm border border-gray-100 dark:border-gray-700 hover:shadow-2xl hover:shadow-pink-500/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${contact.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${contact.color} mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                <contact.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">
                {contact.label}
              </h3>
              <p className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-600 transition-all duration-300">
                {contact.value}
              </p>

              {/* Arrow indicator */}
              <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
          <div className="inline-block mb-4">
            <span className="text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Chic@s Shein UNE
            </span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mb-2">
            Moda con esencia. Estilo sin límites.
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} Chic@s Shein UNE. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </section>
  );
}
