'use client';
import { useCart } from '@/context/CartContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import styles from './cart.module.css';

export default function CartPage() {
    const { cart, removeFromCart, addToCart, decreaseQuantity, cartCount } = useCart();

    const totalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    // Mock discount logic
    const totalDiscount = cart.reduce((total, item) => total + ((item.originalPrice - item.price) * item.quantity), 0);

    return (
        <main>
            <Navbar />
            <div className={styles.container}>
                <div className={styles.cartGrid}>
                    <div className={styles.cartItems}>
                        <h2 className={styles.title}>Cart ({cartCount} Items)</h2>

                        {cart.length === 0 ? (
                            <div className={styles.emptyCart}>
                                <p>Your cart is empty!</p>
                                <Link href="/" style={{ color: '#f43397', marginTop: '10px', display: 'inline-block' }}>
                                    Start Shopping
                                </Link>
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div key={item._id || item.id} className={styles.cartItem}>
                                    <img
                                        src={item.images && item.images[0] ? item.images[0] : ""}
                                        alt={item.title}
                                        className={styles.itemImage}
                                    />
                                    <div className={styles.itemDetails}>
                                        <h3 className={styles.itemTitle}>{item.title}</h3>
                                        <div className={styles.itemMeta}>Size: {item.size || 'Free Size'}</div>
                                        <div className={styles.priceRow}>
                                            <span className={styles.price}>₹{item.price}</span>
                                        </div>
                                        <div className={styles.controlsRow}>
                                            <div className={styles.qtyControls}>
                                                <button
                                                    className={styles.qtyBtn}
                                                    onClick={() => decreaseQuantity(item._id || item.id)}
                                                    disabled={item.quantity <= 1}
                                                >-</button>
                                                <span className={styles.qtyValue}>{item.quantity}</span>
                                                <button
                                                    className={styles.qtyBtn}
                                                    onClick={() => addToCart(item, true)}
                                                >+</button>
                                            </div>
                                            <button
                                                className={styles.removeBtn}
                                                onClick={() => removeFromCart(item._id || item.id)}
                                            >
                                                REMOVE
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {cart.length > 0 && (
                        <div className={styles.priceSummary}>
                            <h3 className={styles.summaryTitle}>Price Details</h3>
                            <div className={styles.summaryRow}>
                                <span>Total Product Price</span>
                                <span>₹{totalAmount + totalDiscount}</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>Total Discounts</span>
                                <span className={styles.greenText}>- ₹{totalDiscount}</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>Order Total</span>
                                <span>₹{totalAmount}</span>
                            </div>
                            <div className={styles.totalRow}>
                                <span>Order Total</span>
                                <span>₹{totalAmount}</span>
                            </div>
                            <button className={styles.checkoutBtn} onClick={() => alert('Checkout functionality coming soon!')}>
                                Continue
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </main>
    );
}
