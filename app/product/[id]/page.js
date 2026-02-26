import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import styles from './ProductDetails.module.css';
import AddToCartButton from '@/components/AddToCartButton';
import BuyNowButton from '@/components/BuyNowButton';

export async function generateStaticParams() {
    await dbConnect();
    const products = await Product.find({}, { _id: 1 });
    return products.map((product) => ({
        id: product._id.toString(),
    }));
}

export default async function ProductPage({ params }) {
    const { id } = await params;

    await dbConnect();
    let product = null;
    try {
        product = await Product.findById(id);
    } catch (error) {
        console.error("Invalid product ID:", error);
    }

    if (!product) {
        return <div>Product not found</div>;
    }

    const plainProduct = JSON.parse(JSON.stringify(product));

    return (
        <main>
            <Navbar />

            <div className={`container ${styles.container}`}>
                <div className={styles.grid}>

                    <div className={styles.gallery}>
                        <div className={styles.mainImage}>
                            {plainProduct.images && plainProduct.images[0] && plainProduct.images[0] !== '#' ? (
                                <img src={plainProduct.images[0]} alt={plainProduct.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                            ) : (
                                <span>{plainProduct.title}</span>
                            )}
                        </div>
                        <div className={styles.thumbnailList}>
                            {plainProduct.images && plainProduct.images.length > 0 && plainProduct.images[0] !== '#' ? (
                                plainProduct.images.map((img, i) => (
                                    <div key={i} className={styles.thumbnail}>
                                        <img src={img} alt={`${plainProduct.title} ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                ))
                            ) : (
                                <div className={styles.thumbnail}></div>
                            )}
                        </div>
                        <div className={styles.webActions}>
                            <AddToCartButton product={plainProduct} />
                            <BuyNowButton product={plainProduct} />
                        </div>
                    </div>

                    <div className={styles.info}>
                        <div className={styles.card}>
                            <h1 className={styles.title}>{plainProduct.title}</h1>
                            <div className={styles.priceRow}>
                                <span className={styles.price}>₹{plainProduct.price}</span>
                                <span className={styles.originalPrice}>₹{plainProduct.originalPrice}</span>
                                <span className={styles.discount}>{plainProduct.discount} Off</span>
                            </div>
                            <div className={styles.ratingBadge}>
                                {plainProduct.rating} ★ <span style={{ fontWeight: 400, fontSize: '12px', marginLeft: '4px' }}>{plainProduct.reviews} Reviews</span>
                            </div>
                            <div className={styles.freeDelivery}>
                                Free Delivery
                            </div>
                        </div>

                        <div className={styles.card}>
                            <h3>Select Size</h3>
                            <div className={styles.sizeOptions}>
                                <span className={styles.sizeChip}>S</span>
                                <span className={styles.sizeChip}>M</span>
                                <span className={styles.sizeChip}>L</span>
                                <span className={styles.sizeChip}>XL</span>
                                <span className={styles.sizeChip}>XXL</span>
                            </div>
                        </div>

                        <div className={styles.card}>
                            <h3>Product Details</h3>
                            <p className={styles.description}>{plainProduct.description}</p>
                            <p className={styles.meta}>Name: {plainProduct.title}</p>
                            <p className={styles.meta}>Net Quantity (N): 1</p>
                        </div>

                        <div className={styles.card}>
                            <h3>Sold By</h3>
                            <div className={styles.sellerRow}>
                                <div className={styles.sellerIcon}>S</div>
                                <div className={styles.sellerInfo}>
                                    <p className={styles.sellerName}>Prachi Sringar Supplier</p>
                                    <p className={styles.sellerFollow}>View Shop</p>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            <Footer />
        </main>
    );
}
