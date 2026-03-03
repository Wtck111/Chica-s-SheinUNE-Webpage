import { useState, useCallback } from 'react';
import { Toaster, toast } from 'sonner';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { Features } from '@/sections/Features';
import { Products } from '@/sections/Products';
import { Contact } from '@/sections/Contact';
import { Admin } from '@/sections/Admin';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useAuth } from '@/hooks/useAuth';
import type { Product } from '@/types';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'products' | 'contact'>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  const { 
    products, 
    isLoaded, 
    lastSync,
    addProduct, 
    updateProduct, 
    deleteProduct, 
    syncData,
    forceSave 
  } = useLocalStorage();
  
  const { 
    isAuthenticated, 
    currentUser, 
    login, 
    logout 
  } = useAuth();

  // Toggle dark mode
  const toggleDarkMode = useCallback(() => {
    setIsDarkMode(prev => !prev);
    document.documentElement.classList.toggle('dark');
  }, []);

  // Navigate to page
  const navigate = useCallback((page: string) => {
    setCurrentPage(page as 'home' | 'products' | 'contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Handle consult product (WhatsApp)
  const handleConsult = useCallback((product: Product) => {
    const message = `Hola! Me interesa el producto: ${product.name} (${product.category}) - ${new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
    }).format(product.price)}`;
    
    const whatsappUrl = `https://wa.me/584121234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  }, []);

  // Handle sync/refresh data
  const handleSync = useCallback(() => {
    syncData();
    toast.success('Datos actualizados correctamente', {
      description: `Última sincronización: ${new Date().toLocaleString('es-ES')}`,
    });
  }, [syncData]);

  // Handle save data
  const handleSaveData = useCallback(() => {
    forceSave();
    toast.success('Datos guardados correctamente');
  }, [forceSave]);

  // Handle login with toast
  const handleLogin = useCallback((username: string, password: string): boolean => {
    const success = login(username, password);
    if (success) {
      toast.success(`Bienvenido, ${username}`);
    } else {
      toast.error('Credenciales incorrectas');
    }
    return success;
  }, [login]);

  // Handle logout with toast
  const handleLogout = useCallback(() => {
    logout();
    toast.info('Sesión cerrada');
  }, [logout]);

  // Render current page content
  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onNavigate={navigate} />
            <Features />
            <Products products={products} onConsult={handleConsult} />
            <Contact />
          </>
        );
      case 'products':
        return (
          <>
            <div className="pt-20" />
            <Products products={products} onConsult={handleConsult} />
            <Contact />
          </>
        );
      case 'contact':
        return (
          <>
            <div className="pt-20" />
            <Contact />
          </>
        );
      default:
        return null;
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500" />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <Toaster 
        position="top-right" 
        richColors 
        closeButton
        toastOptions={{
          style: {
            fontFamily: 'inherit',
          },
        }}
      />
      
      <Header
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onNavigate={navigate}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onSync={handleSync}
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
        lastSync={lastSync}
      />
      
      <main className="pt-16">
        {renderContent()}
      </main>
      
      <Admin
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        isAuthenticated={isAuthenticated}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
        products={products}
        onAddProduct={addProduct}
        onUpdateProduct={updateProduct}
        onDeleteProduct={deleteProduct}
        onSaveData={handleSaveData}
      />
    </div>
  );
}

export default App;
