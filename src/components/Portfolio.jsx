import React from 'react';
import './Portfolio.css';
import projectImg from '../assets/profile.jpg'; // Placeholder using profile, or use a color block

const Portfolio = () => {
    const projects = [
        {
            title: 'Newsportal',
            desc: 'A dynamic news portal with real-time updates, categories, and admin CMS.',
            tags: ['React', 'Node.js', 'MongoDB'],
            image: 'https://placehold.co/600x400/2FA4A9/FFFFFF?text=Newsportal'
        },
        {
            title: 'Ecommerce',
            desc: 'Full-featured online store with cart, checkout, payment gateway, and order tracking.',
            tags: ['React', 'Node.js', 'MongoDB', 'Redux'],
            image: 'https://placehold.co/600x400/EAF7F7/2FA4A9?text=Ecommerce'
        },
        {
            title: 'Business Landing Page',
            desc: 'High-converting landing page for corporate clients with advanced animations.',
            tags: ['React', 'Framer Motion', 'Tailwind'],
            image: 'https://placehold.co/600x400/1F2933/FFFFFF?text=Business+Page'
        }
    ];

    return (
        <section id="portfolio" className="section portfolio-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Recent Projects</h2>
                </div>

                <div className="portfolio-grid">
                    {projects.map((project, index) => (
                        <div className="portfolio-card" key={index}>
                            <div className="portfolio-img-wrapper">
                                <img src={project.image} alt={project.title} className="portfolio-img" />
                            </div>
                            <div className="portfolio-content">
                                <h3 className="portfolio-title">{project.title}</h3>
                                <p className="portfolio-desc">{project.desc}</p>
                                <div className="portfolio-tags">
                                    {project.tags.map((tag, idx) => (
                                        <span className="tech-tag" key={idx}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
