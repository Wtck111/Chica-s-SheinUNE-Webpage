import { useState, useEffect, useCallback } from 'react';
import type { Product } from '@/types';

const PRODUCTS_KEY = 'chicasshein_products';
const LAST_SYNC_KEY = 'chicasshein_last_sync';

export function useLocalStorage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [lastSync, setLastSync] = useState<string | null>(null);

  // Cargar productos desde localStorage al iniciar
  useEffect(() => {
    const loadProducts = () => {
      try {
        const savedProducts = localStorage.getItem(PRODUCTS_KEY);
        const savedSync = localStorage.getItem(LAST_SYNC_KEY);
        
        if (savedProducts) {
          setProducts(JSON.parse(savedProducts));
        } else {
          // Si no hay productos guardados, iniciar con array vacío
          setProducts([]);
        }
        
        if (savedSync) {
          setLastSync(savedSync);
        }
      } catch (error) {
        console.error('Error loading products from localStorage:', error);
        setProducts([]);
      }
      setIsLoaded(true);
    };

    loadProducts();
  }, []);

  // Guardar productos en localStorage
  const saveProducts = useCallback((newProducts: Product[]) => {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(newProducts));
      setProducts(newProducts);
      
      const syncTime = new Date().toISOString();
      localStorage.setItem(LAST_SYNC_KEY, syncTime);
      setLastSync(syncTime);
      
      return true;
    } catch (error) {
      console.error('Error saving products to localStorage:', error);
      return false;
    }
  }, []);

  // Agregar un nuevo producto
  const addProduct = useCallback((product: Product) => {
    const updatedProducts = [...products, product];
    return saveProducts(updatedProducts);
  }, [products, saveProducts]);

  // Actualizar un producto existente
  const updateProduct = useCallback((updatedProduct: Product) => {
    const updatedProducts = products.map(p => 
      p.id === updatedProduct.id ? updatedProduct : p
    );
    return saveProducts(updatedProducts);
  }, [products, saveProducts]);

  // Eliminar un producto
  const deleteProduct = useCallback((productId: string) => {
    const updatedProducts = products.filter(p => p.id !== productId);
    return saveProducts(updatedProducts);
  }, [products, saveProducts]);

  // Sincronizar/actualizar datos (recargar desde localStorage)
  const syncData = useCallback(() => {
    try {
      const savedProducts = localStorage.getItem(PRODUCTS_KEY);
      const savedSync = localStorage.getItem(LAST_SYNC_KEY);
      
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      }
      
      if (savedSync) {
        setLastSync(savedSync);
      }
      
      return true;
    } catch (error) {
      console.error('Error syncing data:', error);
      return false;
    }
  }, []);

  // Forzar guardado actual
  const forceSave = useCallback(() => {
    return saveProducts(products);
  }, [products, saveProducts]);

  return {
    products,
    isLoaded,
    lastSync,
    saveProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    syncData,
    forceSave,
  };
}
