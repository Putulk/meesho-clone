'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from "next-auth/react";
import styles from './signup.module.css';

export default function Signup() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();

        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }

        try {
            const signupRes = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await signupRes.json();

            if (!signupRes.ok) {
                alert(data.message || 'Signup failed');
                return;
            }

            const result = await signIn('credentials', {
                redirect: false,
                email,
                password,
            });

            if (result.error) {
                alert('Login after signup failed');
            } else {
                alert('Signup Successful!');
                router.push('/');
            }
        } catch (error) {
            console.error('Signup error:', error);
            alert('Something went wrong. Please try again.');
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.banner}>
                    <img
                        src="https://images.meesho.com/images/marketing/1661417516766.webp"
                        alt="Sign Up Banner"
                        className={styles.bannerImage}
                    />
                </div>
                <div className={styles.formContainer}>
                    <h2 className={styles.title}>Sign Up to view your profile</h2>
                    <p className={styles.subtitle}>Create your account with email and password</p>

                    <form onSubmit={handleSignup}>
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
                                <label className={styles.label}>Password (min 6 chars)</label>
                            </div>
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            Complete Signup
                        </button>
                    </form>

                    <div className={styles.terms}>
                        By continuing, you agree to Prachi Sringar's{' '}
                        <Link href="/terms" className={styles.termsLink}>
                            Terms of Use
                        </Link>{' '}
                        and{' '}
                        <Link href="/privacy" className={styles.termsLink}>
                            Privacy Policy
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
