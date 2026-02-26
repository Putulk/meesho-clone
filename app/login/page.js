'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from "next-auth/react";
import styles from './login.module.css';

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        const result = await signIn('credentials', {
            redirect: false,
            email,
            password,
        });

        if (result.error) {
            alert('Invalid credentials');
        } else {
            router.push('/');
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.banner}>
                    <img
                        src="https://images.meesho.com/images/marketing/1661417516766.webp"
                        alt="Login Banner"
                        className={styles.bannerImage}
                    />
                </div>
                <div className={styles.formContainer}>
                    <h2 className={styles.title}>Login to your profile</h2>
                    <p className={styles.subtitle}>Enter your credentials</p>

                    <form onSubmit={handleLogin}>
                        <div className={styles.inputGroup}>
                            <div className={styles.inputWrapper}>
                                <input
                                    type="email"
                                    className={styles.input}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder=" "
                                    required
                                />
                                <label className={styles.label}>Email ID</label>
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <div className={styles.inputWrapper}>
                                <input
                                    type="password"
                                    className={styles.input}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder=" "
                                    required
                                />
                                <label className={styles.label}>Password</label>
                            </div>
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            Login
                        </button>
                    </form>

                    <div className={styles.terms}>
                        New to Prachi Sringar?{' '}
                        <Link href="/signup" className={styles.termsLink}>
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
