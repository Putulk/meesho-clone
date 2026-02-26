import styles from './Footer.module.css';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>

                <div className={styles.promoSection}>
                    <img src="/images/footer-logo.png" alt="Prachi Sringar Logo" className={styles.footerLogo} />
                    <h2 className={styles.promoTitle}>Shop Non-Stop on Prachi Sringar</h2>
                    <p className={styles.brandDescription}>
                        Your one-stop destination for premium beauty products and elegant apparel.
                        Bringing elegance and style to your doorstep.
                    </p>
                    <p className={styles.promoText}>Trusted by &gt; 1 Crore Resellers & 10 Crore Customers</p>
                    <p className={styles.promoSub}>Careers | Become a supplier | Hall of Fame</p>
                </div>

                <div className={styles.linksSection}>
                    <div className={styles.column}>
                        <h4>Contact Us</h4>
                        <p>Prachi Sringar and Gift Corner,</p>
                        <p>Opposite Post-Office, Main Road ,</p>
                        <p>Simri Bakhtiyarpur,</p>
                        <p>Saharsa, 852127,</p>
                        <p>Bihar, India</p>
                        <p>E-mail address: support@prachisringar.com</p>
                        <p>© 2018 Prachi Sringar</p>
                    </div>

                    <div className={styles.column}>
                        <h4>Reach out to us</h4>
                        <div className={styles.socials}>
                            <span>Facebook</span>
                            <span>Instagram</span>
                            <span>YouTube</span>
                            <span>LinkedIn</span>
                            <span>Twitter</span>
                        </div>
                    </div>

                    <div className={styles.column}>
                        <h4>More</h4>
                        <Link href="#">Become a Supplier</Link>
                        <Link href="#">Newsroom</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
