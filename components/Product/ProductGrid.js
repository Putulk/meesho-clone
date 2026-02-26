import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

const ProductGrid = ({ products }) => {
    return (
        <section className={styles.gridSection}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.heading}>Products For You</h2>
                <div className={styles.grid}>
                    {products.map(product => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductGrid;
