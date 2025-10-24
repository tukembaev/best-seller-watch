'use client';

import * as React from 'react';
import { toast } from 'sonner';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  variant?: string; // Optional: color, size, etc.
}

interface CartContextType {
  items: CartItem[];
  itemsCount: number;
  total: number;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = React.createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  React.useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to parse cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  React.useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const itemsCount = items.reduce((total, item) => total + item.quantity, 0);
  const total = items.reduce((total, item) => total + item.price * item.quantity, 0);

  const addItem = React.useCallback(
    (item: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
      setItems((currentItems) => {
        const existingItem = currentItems.find((i) => i.productId === item.productId);

        if (existingItem) {
          toast.success('Updated quantity in cart', {
            description: `${item.name} quantity increased`,
          });
          return currentItems.map((i) =>
            i.productId === item.productId ? { ...i, quantity: i.quantity + quantity } : i
          );
        }

        toast.success('Added to cart', {
          description: `${item.name} has been added to your cart`,
        });
        return [...currentItems, { ...item, quantity }];
      });
    },
    []
  );

  const removeItem = React.useCallback((productId: string) => {
    setItems((currentItems) => {
      const item = currentItems.find((i) => i.productId === productId);
      if (item) {
        toast.success('Removed from cart', {
          description: `${item.name} has been removed from your cart`,
        });
      }
      return currentItems.filter((i) => i.productId !== productId);
    });
  }, []);

  const updateQuantity = React.useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((currentItems) => currentItems.filter((i) => i.productId !== productId));
      return;
    }

    setItems((currentItems) =>
      currentItems.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = React.useCallback(() => {
    setItems([]);
    toast.success('Cart cleared', {
      description: 'All items have been removed from your cart',
    });
  }, []);

  return (
    <CartContext.Provider
      value={{ items, itemsCount, total, addItem, removeItem, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = React.useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

