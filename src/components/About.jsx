import React from 'react';
import './About.css';
import { SiMongodb, SiReact, SiNodedotjs, SiExpress } from 'react-icons/si';

// Reusing the profile image or a placeholder if preferred. 
// For "Image with floating tech icons", we'll create a composition.
import aboutImg from '../assets/about.jpg';

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container about-container">
                <div className="about-image-wrapper">
                    <div className="about-img-bg"></div>
                    <img src={aboutImg} alt="About Me" className="about-img" />

                    {/* Floating Icons */}
                    <div className="floating-icon icon-mongo">
                        <SiMongodb size={28} color="#47A248" />
                    </div>
                    <div className="floating-icon icon-react">
                        <SiReact size={28} color="#61DAFB" />
                    </div>
                    <div className="floating-icon icon-node">
                        <SiNodedotjs size={28} color="#339933" />
                    </div>
                    <div className="floating-icon icon-express">
                        <SiExpress size={28} color="#000000" />
                    </div>
                </div>

                <div className="about-content">
                    <h2 className="section-title">Who Am I</h2>
                    <p className="about-description">
                        I have worked with clients from various industries to design and develop
                        high-quality web applications. I specialize in full-stack JavaScript
                        development using the MERN stack and modern UI frameworks.
                    </p>

                    <div className="about-highlights">
                        <div className="highlight-item">
                            <span className="check-icon">✓</span>
                            <div>
                                <h3>I Can Build Scalable Applications</h3>
                                <p>Robust architectures handling high traffic and data.</p>
                            </div>
                        </div>
                        <div className="highlight-item">
                            <span className="check-icon">✓</span>
                            <div>
                                <h3>I Follow Modern Web Standards</h3>
                                <p>Clean code, accessibility, and responsive design practices.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
