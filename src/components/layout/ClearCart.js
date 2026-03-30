'use client';
import { useContext, useEffect } from "react";
import { CartContext } from "@/components/AppContext";

export default function ClearCart() {
  const { clearCart } = useContext(CartContext);
  
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.href.includes('clear-cart=1')) {
      clearCart();
    }
  }, [clearCart]);

  return null;
}
