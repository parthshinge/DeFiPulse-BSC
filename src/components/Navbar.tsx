"use client";

import Link from 'next/link';
import React from 'react';

export default function Navbar() {
    const handleConnect = () => {
        alert("Wallet connection feature coming soon!");
    };

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="glass-panel" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            margin: '1rem auto',
            maxWidth: 'var(--max-width)',
            position: 'sticky',
            top: '1rem',
            zIndex: 100
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                    width: '32px',
                    height: '32px',
                    background: 'var(--primary)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    color: '#000'
                }}>D</div>
                <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>DeFiPulse</span>
            </div>

            <div style={{ display: 'flex', gap: '2rem' }}>
                <Link href="#dashboard" style={{ opacity: 0.8 }} onClick={(e) => handleScroll(e, 'dashboard')}>Dashboard</Link>
                <Link href="#earn" style={{ opacity: 0.8 }} onClick={(e) => handleScroll(e, 'earn')}>Yield</Link>
                <Link href="#swap" style={{ opacity: 0.8 }} onClick={(e) => handleScroll(e, 'swap')}>Swap</Link>
            </div>

            <button className="btn btn-primary" onClick={handleConnect}>
                Connect Wallet
            </button>
        </nav>
    );
}
