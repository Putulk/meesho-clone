'use client';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import styles from '../app/product/[id]/ProductDetails.module.css';

export default function BuyNowButton({ product }) {
    const router = useRouter();
    const { addToCart } = useCart();

    const handleBuyNow = () => {
        addToCart(product, true);
        router.push('/cart');
    };

    return (
        <button
            className={styles.buyNow}
            onClick={handleBuyNow}
        >
            <span className={styles.btnIcon}>⏩</span> Buy Now
        </button>
    );
}
