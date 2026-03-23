import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();

    return (
        <nav style={styles.navbar}>
            <div style={styles.brand} onClick={() => navigate('/Welcome')}>
                {/* Icon */}
                <div style={styles.iconWrapper}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="9" cy="7" r="4" stroke="white" strokeWidth="2" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>
                {/* Text */}
                <span style={styles.logoText}>
                    Social<span style={styles.logoAccent}>pedia</span>
                </span>
            </div>
        </nav>
    );
};

const styles = {
    navbar: {
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        backgroundColor: 'rgba(255, 255, 255, 0.75)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
        padding: '10px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    },
    brand: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        cursor: 'pointer',
        textDecoration: 'none',
    },
    iconWrapper: {
        width: '38px',
        height: '38px',
        borderRadius: '10px',
        background: 'linear-gradient(135deg, #111827 0%, #374151 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    },
    logoText: {
        fontSize: '22px',
        fontWeight: '800',
        color: '#111827',
        letterSpacing: '-0.5px',
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    logoAccent: {
        color: '#6366f1',
    },
};

export default Header;