'use client';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import styles from './Navbar.module.css';

const Navbar = () => {
    const { data: session, status } = useSession();
    return (
        <header className={styles.header}>
            <div className={styles.topBar}>
                <div className={`container ${styles.navContainer}`}>

                    <div className={styles.logoSection}>
                        <Link href="/" className={styles.logo}>
                            <img src="/images/logo.png" alt="Prachi Sringar" className={styles.navbarLogo} />
                        </Link>
                    </div>

                    <div className={styles.searchSection}>
                        <div className={styles.searchBox}>
                            <span className={styles.searchIcon}>🔍</span>
                            <input
                                type="text"
                                placeholder="Try Saree, Kurti or Search by Product Code"
                                className={styles.searchInput}
                            />
                        </div>
                    </div>

                    <div className={styles.actionsSection}>
                        <div className={styles.actionItem}>
                            <span>Become a Supplier</span>
                        </div>
                        <div className={styles.navLinks}>
                            <div className={styles.profileWrapper}>
                                <Link href="/profile" className={styles.navLink}>
                                    <span className={styles.icon}>👤</span>
                                    <span>Profile</span>
                                </Link>
                                <div className={styles.profileDropdown}>
                                    {status === 'authenticated' ? (
                                        <>
                                            <h4 className={styles.dropdownTitle}>Hello {session.user.name || 'User'}</h4>
                                            <p className={styles.dropdownSubtitle}>{session.user.email}</p>
                                            <div className={styles.loginRow}>
                                                <span className={styles.icon}>🎒</span>
                                                <Link href="/orders" className={styles.dropdownLink}>My Orders</Link>
                                            </div>
                                            <div className={styles.separator}></div>
                                            <button
                                                onClick={() => signOut({ callbackUrl: '/' })}
                                                className={styles.signupBtn}
                                                style={{ cursor: 'pointer', border: 'none', fontSize: '16px' }}
                                            >
                                                Log Out
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <h4 className={styles.dropdownTitle}>Hello User</h4>
                                            <p className={styles.dropdownSubtitle}>To access your Prachi Sringar account</p>
                                            <Link href="/signup" className={styles.signupBtn}>
                                                Sign Up
                                            </Link>
                                            <div className={styles.loginRow}>
                                                <span className={styles.icon}>🎒</span>
                                                <Link href="/orders" className={styles.dropdownLink}>My Orders</Link>
                                            </div>
                                            <div className={styles.separator}></div>
                                            <div className={styles.loginRow}>
                                                <span>Existing User?</span>
                                                <Link href="/login" className={styles.loginLink}>Log In</Link>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                            <Link href="/cart" className={styles.navLink}>
                                <span className={styles.icon}>🛒</span>
                                <span>Cart</span>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>

            <div className={styles.bottomBar}>
                <div className={`container ${styles.menuContainer}`}>
                    <ul className={styles.menuList}>
                        {['Women Ethnic', 'Women Western', 'Men', 'Kids', 'Home & Kitchen', 'Beauty & Health', 'Jewellery & Accessories', 'Bags & Footwear', 'Electronics'].map((item) => {
                            const slug = item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
                            return (
                                <li key={item} className={styles.menuItem}>
                                    <Link href={`/category/${slug}`} className={styles.menuLink}>
                                        {item}
                                    </Link>
                                    <div className={styles.megaMenu}>
                                        {/* Simplified Mega Menu Placeholder */}
                                        <div className={styles.megaContent}>
                                            <h4>Popular in {item}</h4>
                                            <p>View all {item} products</p>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
