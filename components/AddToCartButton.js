'use client';
import { useCart } from '../context/CartContext';
import styles from '../app/product/[id]/ProductDetails.module.css';

export default function AddToCartButton({ product }) {
    const { addToCart } = useCart();

    return (
        <button
            className={styles.addToCart}
            onClick={() => addToCart(product)}
        >
            <span className={styles.btnIcon}>🛒</span> Add to Cart
        </button>
    );
}
