'use client';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect } from 'react';
import styles from './profile.module.css';

export default function ProfilePage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        }
    }, [status, router]);

    if (status === 'loading') {
        return <div className="container">Loading...</div>;
    }

    if (!session) return null;

    return (
        <div className={styles.container}>
            <div className={`container ${styles.card}`}>
                <div className={styles.header}>
                    <div className={styles.avatar}>
                        {session.user.name ? session.user.name[0].toUpperCase() : session.user.email[0].toUpperCase()}
                    </div>
                    <div className={styles.userInfo}>
                        <h2>{session.user.name || 'Prachi Sringar User'}</h2>
                        <p>{session.user.email}</p>
                    </div>
                </div>

                <div className={styles.section}>
                    <h3>My Account</h3>
                    <div className={styles.links}>
                        <Link href="/orders" className={styles.link}>
                            <span className={styles.linkIcon}>🎒</span>
                            <span>My Orders</span>
                        </Link>
                        <Link href="/cart" className={styles.link}>
                            <span className={styles.linkIcon}>🛒</span>
                            <span>My Cart</span>
                        </Link>
                    </div>
                </div>

                <div className={styles.section}>
                    <h3>Settings</h3>
                    <div className={styles.links}>
                        <div className={styles.link} style={{ cursor: 'default' }}>
                            <span className={styles.linkIcon}>📍</span>
                            <span>Saved Addresses (Placeholder)</span>
                        </div>
                        <div className={styles.link} style={{ cursor: 'default' }}>
                            <span className={styles.linkIcon}>💳</span>
                            <span>Payment Methods (Placeholder)</span>
                        </div>
                    </div>
                </div>

                <button
                    className={styles.logoutBtn}
                    onClick={() => signOut({ callbackUrl: '/' })}
                >
                    Log Out
                </button>
            </div>
        </div>
    );
}
