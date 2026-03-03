import { useState, useEffect } from 'react';
import { Menu, Moon, Sun, RefreshCw, ShoppingBag, Home, Phone, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onNavigate: (page: string) => void;
  onOpenAdmin: () => void;
  onSync: () => void;
  isAuthenticated: boolean;
  onLogout: () => void;
  lastSync: string | null;
}

export function Header({ 
  isDarkMode, 
  toggleDarkMode, 
  onNavigate, 
  onOpenAdmin,
  onSync,
  isAuthenticated,
  onLogout,
  lastSync,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
  };

  const formatLastSync = (syncDate: string | null) => {
    if (!syncDate) return 'Nunca';
    const date = new Date(syncDate);
    return date.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'products', label: 'Productos', icon: ShoppingBag },
    { id: 'contact', label: 'Contactos', icon: Phone },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg shadow-pink-500/5' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button 
            onClick={() => handleNavigate('home')}
            className="flex items-center space-x-2 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/25 group-hover:scale-110 transition-transform duration-300">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent hidden sm:block">
              CSU
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center">
            <div className="flex items-center space-x-1 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-full p-1 border border-gray-200 dark:border-gray-700">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className="flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-white dark:hover:bg-gray-700 transition-all duration-300"
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-2">
            {/* Sync Button */}
            <button
              onClick={onSync}
              className="hidden sm:flex items-center space-x-1 px-3 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-300"
              title="Actualizar/Sincronizar datos"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden lg:inline">Actualizar</span>
            </button>

            {/* Dark Mode Toggle */}
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-white/80 dark:hover:bg-gray-800/80 transition-colors"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>

            {/* Admin Button (Desktop) */}
            <button
              onClick={onOpenAdmin}
              className="hidden md:flex items-center space-x-1 px-3 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-300"
            >
              <User className="w-4 h-4" />
              <span className="hidden lg:inline">Admin</span>
            </button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md">
                <div className="flex flex-col space-y-6 mt-8">
                  {/* Mobile Nav Items */}
                  <div className="space-y-2">
                    {navItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleNavigate(item.id)}
                        className="w-full flex items-center space-x-3 p-4 rounded-xl text-left text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-950/30 transition-all duration-300"
                      >
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    {/* Sync Button Mobile */}
                    <button
                      onClick={() => {
                        onSync();
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center space-x-3 p-4 rounded-xl text-left text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-950/30 transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center">
                        <RefreshCw className="w-5 h-5 text-white" />
                      </div>
                      <span>Actualizar</span>
                    </button>

                    {/* Dark Mode Toggle Mobile */}
                    <button 
                      onClick={() => {
                        toggleDarkMode();
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center space-x-3 p-4 rounded-xl text-left text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-950/30 transition-all duration-300"
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 'bg-gradient-to-r from-indigo-500 to-purple-600'}`}>
                        {isDarkMode ? (
                          <Sun className="w-5 h-5 text-white" />
                        ) : (
                          <Moon className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <span>{isDarkMode ? 'Modo Claro' : 'Modo Oscuro'}</span>
                    </button>
                  </div>

                  {/* Admin Section */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    {isAuthenticated ? (
                      <>
                        <p className="text-sm text-gray-500 mb-2 px-4">
                          Admin: <span className="font-medium">{isAuthenticated ? 'Conectado' : ''}</span>
                        </p>
                        <button
                          onClick={() => {
                            onOpenAdmin();
                            setIsOpen(false);
                          }}
                          className="w-full flex items-center space-x-3 p-4 rounded-xl text-left text-lg font-medium text-pink-500 hover:text-pink-600 hover:bg-pink-50 dark:hover:bg-pink-950/30 transition-all duration-300 mb-2"
                        >
                          <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/50 flex items-center justify-center">
                            <User className="w-5 h-5 text-pink-500" />
                          </div>
                          <span>Panel de Administración</span>
                        </button>
                        <button
                          onClick={() => {
                            onLogout();
                            setIsOpen(false);
                          }}
                          className="w-full flex items-center space-x-3 p-4 rounded-xl text-left text-lg font-medium text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all duration-300"
                        >
                          <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/50 flex items-center justify-center">
                            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                          </div>
                          <span>Cerrar Sesión</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          onOpenAdmin();
                          setIsOpen(false);
                        }}
                        className="w-full flex items-center space-x-3 p-4 rounded-xl text-left text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-950/30 transition-all duration-300"
                      >
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <span>Acceso de Administradores</span>
                      </button>
                    )}
                  </div>

                  {/* Last Sync */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4 px-4">
                    <p className="text-xs text-gray-500">
                      Última actualización: {formatLastSync(lastSync)}
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
