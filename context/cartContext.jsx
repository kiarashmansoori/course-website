"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
export function CardProvider({ children }) {
  const [cart, setCart] = useState([]);
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.log(error);
      localStorage.removeItem("cart");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addTocart = (course) => {
    setCart((prev) => {
      const exists = prev.some((item) => item._id === course._id);
      if (exists) return prev;
      return [...prev, course];
    });
  };

  const removeFromCart = (courseId) => {
    setCart((prev) => prev.filter((item) => item._id !== courseId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const isInCart = (courseId) => {
    return cart.some((item) => item._id === courseId);
  };

  const cartCount = cart.length;
  const totalDiscountPrice = cart.reduce((sum, course) => {
    if (course.discountPrice) {
      sum += course.price - Number(course.discountPrice);
    }
    return sum;
  }, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        totalPrice,
        addTocart,
        removeFromCart,
        clearCart,
        isInCart,
        totalDiscountPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("usecart must be used within cartProvider");
  }

  return context;
}
