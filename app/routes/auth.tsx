import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router';
import { usePuterStore } from '~/lib/puter';

export const meta = () => ([
    {title: "AI Resume Analyzer | Auth"},
    {name: "description", content: "Log into your account to continue"}
])

const auth = () => {
    const { isLoading, auth } = usePuterStore();
    const location = useLocation();
    const next = location.search.split('next=')[1];
    const navigate = useNavigate();

    useEffect(() => {
        if(auth.isAuthenticated) navigate(next);
    }, [auth.isAuthenticated, next])

    return (
        <main className="min-h-screen flex">
            {/* Form panel */}
            <section className="w-full lg:w-[45%] flex items-center justify-center bg-paper px-8">
                <div className="flex flex-col gap-8 w-full max-w-sm">
                    <div className="flex flex-col gap-2">
                        <span className="eyebrow">Resume Ledger</span>
                        <h2 className="text-4xl font-display italic font-medium text-ink-900">
                            {auth.isAuthenticated ? "Welcome back" : "Sign in to continue"}
                        </h2>
                        <p className="text-sm text-ink-600">
                            {auth.isAuthenticated
                                ? "You're signed in and ready to review your applications."
                                : "Track every application and see exactly how it scores."}
                        </p>
                    </div>

                    {isLoading ? (
                        <button className="auth-button animate-pulse">
                            <p>Signing you in…</p>
                        </button>
                    ) : auth.isAuthenticated ? (
                        <button className="auth-button" onClick={auth.signOut}>
                            <p>Log Out</p>
                        </button>
                    ) : (
                        <button className="auth-button" onClick={auth.signIn}>
                            <p>Log In</p>
                        </button>
                    )}

                    <p className="eyebrow">No spam. No resume storage you don't control.</p>
                </div>
            </section>

            {/* Brand panel */}
            <section
                className="hidden lg:flex w-[55%] items-end p-12 bg-ink-900 bg-[url('/images/bg-auth.svg')] bg-cover bg-center"
            >
                <div className="max-w-sm">
                    <p className="font-display italic text-3xl text-paper leading-snug">
                        "Every application, logged and scored — so you know exactly where you stand."
                    </p>
                </div>
            </section>
        </main>
    )
}

export default auth;
