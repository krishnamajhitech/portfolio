import React from 'react';
import './Experience.css';

const Experience = () => {
    const stats = [
        { value: '04', label: 'Years Experience' },
        { value: '150+', label: 'Projects Done' },
        { value: '75+', label: 'Happy Clients' },
        { value: '22+', label: 'Awards Received' },
    ];

    return (
        <section className="experience-section">
            <div className="container">
                <div className="experience-grid">
                    {stats.map((stat, index) => (
                        <div className="stat-card" key={index}>
                            <h3 className="stat-value">{stat.value}</h3>
                            <p className="stat-label">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
