import styles from './ProductCard.module.css';
import Link from 'next/link';

const ProductCard = ({ product }) => {
    return (
        <Link href={`/product/${product._id}`} className={styles.card}>
            <div className={styles.imageContainer}>
                {product.images && product.images[0] && product.images[0] !== '#' ? (
                    <img src={product.images[0]} alt={product.title} className={styles.productImage} />
                ) : (
                    <div className={styles.placeholderImage}>{product.title.substring(0, 2)}</div>
                )}
            </div>
            <div className={styles.details}>
                <h3 className={styles.title}>{product.title}</h3>

                <div className={styles.priceRow}>
                    <span className={styles.price}>₹{product.price}</span>
                    <span className={styles.originalPrice}>₹{product.originalPrice}</span>
                    <span className={styles.discount}>{product.discount} Off</span>
                </div>

                <div className={styles.badges}>
                    <span className={styles.freeDelivery}>Free Delivery</span>
                </div>

                <div className={styles.ratingRow}>
                    <span className={styles.ratingBadge}>
                        {product.rating} ★
                    </span>
                    <span className={styles.reviews}>{product.reviews} Reviews</span>
                </div>

                {product.trusted && (
                    <div className={styles.trustedBadge}>
                        Trusted
                    </div>
                )}

            </div>
        </Link>
    );
};

export default ProductCard;
