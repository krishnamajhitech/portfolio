import React, { useState, useEffect } from 'react';
import './Header.css';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import logoImg from '../assets/logo.png';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Portfolio', href: '#portfolio' },
    ];

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <a href="#home" className="logo-link">
                    <img src={logoImg} alt="Krishna Majhi" className="logo-img" />
                </a>

                <nav className="nav-menu">
                    <ul className="nav-list">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a href={link.href} className="nav-link">{link.name}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="header-actions">
                    <div className="social-icons">
                        <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
                    </div>
                    <a href="#contact" className="btn btn-primary cta-btn">LET’S TALK</a>
                </div>
            </div>
        </header>
    );
};

export default Header;
