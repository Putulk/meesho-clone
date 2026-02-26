import Link from 'next/link';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.heroSection}>
            <div className={`container ${styles.container}`}>

                <div className={styles.bannerWrapper}>
                    <div className={styles.mainBanner}>
                        <h1>Lowest Prices Best Quality Shopping</h1>
                        <div className={styles.deliveryInfo}>
                            <div className={styles.infoItem}>
                                <span className={styles.icon}>🚚</span>
                                <span>Free Delivery</span>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.icon}>💰</span>
                                <span>Cash on Delivery</span>
                            </div>
                            <div className={styles.infoItem}>
                                <span className={styles.icon}>↩️</span>
                                <span>Easy Returns</span>
                            </div>
                        </div>
                        <Link href="/download-app" className={styles.ctaButton}>
                            Download the Prachi Sringar App
                        </Link>
                    </div>
                    <div className={styles.bannerImage}>
                        <img
                            src="/images/shopping-model.png"
                            alt="Shopping Model"
                            className={styles.modelImage}
                        />
                    </div>
                </div>

                <div className={styles.topCategories}>
                    <h2>Top Categories to choose from</h2>
                    <div className={styles.categoryGrid}>
                        <Link href="/category/fashion" className={`${styles.categoryCard} ${styles.fashionCard}`}>
                            <span>Fashion</span>
                        </Link>
                        <Link href="/category/kitchen" className={`${styles.categoryCard} ${styles.kitchenCard}`}>
                            <span>Home & Kitchen</span>
                        </Link>
                        <Link href="/category/beauty" className={`${styles.categoryCard} ${styles.beautyCard}`}>
                            <span>Beauty</span>
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
