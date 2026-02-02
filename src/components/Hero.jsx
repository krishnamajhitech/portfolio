import React from 'react';
import './Hero.css';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Hello, I'm <span className="highlight-text">Krishna Kumar Majhi</span>
                    </h1>
                    <h2 className="hero-subtitle">MERN Stack Developer</h2>
                    <p className="hero-description">
                        I am a professional MERN Stack Developer with 4+ years of experience
                        building scalable web applications using MongoDB, Express, React, and Node.js.
                        I specialize in modern, performance-driven, and user-friendly solutions.
                    </p>
                    <div className="hero-buttons">
                        <a href="#about" className="btn btn-outline">Learn More</a>
                        <a href="#contact" className="btn btn-primary">Contact Us</a>
                    </div>
                </div>

                <div className="hero-image-wrapper">
                    <div className="hero-circle-bg"></div>
                    <div className="image-container">
                        <img src={profileImg} alt="Krishna Kumar Majhi" className="hero-img" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
