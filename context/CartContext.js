'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext({});

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    // Load cart from local storage on mount
    useEffect(() => {
        const storedCart = localStorage.getItem('meesho_cart');
        if (storedCart) {
            setCart(JSON.parse(storedCart));
        }
    }, []);

    // Save cart to local storage whenever it changes
    useEffect(() => {
        localStorage.setItem('meesho_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, silent = false) => {
        setCart((prevCart) => {
            const idToUse = product._id || product.id;
            const existingItem = prevCart.find((item) => (item._id === idToUse || item.id === idToUse));
            if (existingItem) {
                return prevCart.map((item) =>
                    (item._id === idToUse || item.id === idToUse) ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
        if (!silent) {
            alert('Product added to cart!');
        }
    };

    const decreaseQuantity = (productId) => {
        setCart((prevCart) => {
            return prevCart.map((item) =>
                (item._id === productId || item.id === productId) ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
            );
        });
    };

    const removeFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter((item) => (item._id !== productId && item.id !== productId)));
    };

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, decreaseQuantity, removeFromCart, cartCount }}>
            {children}
        </CartContext.Provider>
    );
};
