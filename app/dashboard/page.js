'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import { LogOut, Wallet, RefreshCw } from 'lucide-react';

export default function Dashboard() {
    const [balance, setBalance] = useState(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const checkBalance = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/getBalance');
            const data = await res.json();
            if (res.ok) {
                setBalance(data.balance);
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#0070f3', '#00ff88', '#7928ca']
                });
            } else {
                router.push('/login');
            }
        } catch (err) {
            console.error('Failed to fetch balance');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        // Simple way to logout: clear cookie and redirect
        document.cookie = 'token=; Max-Age=0; path=/;';
        router.push('/login');
    };

    return (
        <div className="min-h-screen p-8">
            <nav className="flex justify-between items-center mb-12">
                <h1 className="text-2xl font-bold text-gradient">Kodbank Dashboard</h1>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 opacity-70 hover:opacity-100 transition"
                >
                    <LogOut size={20} /> Logout
                </button>
            </nav>

            <div className="max-w-4xl mx-auto space-y-8">
                <div className="glass p-12 text-center space-y-6">
                    <div className="mx-auto w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                        <Wallet size={40} className="text-primary" />
                    </div>

                    <h2 className="text-4xl font-bold">Welcome back!</h2>
                    <p className="opacity-70 max-w-md mx-auto">
                        Securely manage your assets and track your balance in real-time.
                    </p>

                    <div className="pt-8">
                        {balance !== null ? (
                            <div className="space-y-4 animate-in fade-in zoom-in duration-500">
                                <p className="text-xl opacity-70">Your balance is</p>
                                <p className="text-6xl font-bold text-gradient">₹{Number(balance).toLocaleString()}</p>
                                <button
                                    onClick={checkBalance}
                                    disabled={loading}
                                    className="mt-8 flex items-center gap-2 mx-auto opacity-50 hover:opacity-100 transition"
                                >
                                    <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                                    Refresh
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={checkBalance}
                                disabled={loading}
                                className="btn-primary px-12 py-4 rounded-full font-bold text-xl flex items-center gap-3 mx-auto"
                            >
                                {loading ? <RefreshCw className="animate-spin" /> : <Wallet />}
                                Check Balance
                            </button>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass p-6">
                        <h3 className="font-bold mb-2">Secure Storage</h3>
                        <p className="text-sm opacity-60">Your funds are protected by industry-leading encryption.</p>
                    </div>
                    <div className="glass p-6">
                        <h3 className="font-bold mb-2">Instant Transfers</h3>
                        <p className="text-sm opacity-60">Send money to any Kodbank user instantly with zero fees.</p>
                    </div>
                    <div className="glass p-6">
                        <h3 className="font-bold mb-2">24/7 Support</h3>
                        <p className="text-sm opacity-60">Our dedicated team is always here to help you with any issues.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
