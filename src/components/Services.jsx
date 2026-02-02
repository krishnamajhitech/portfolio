import React from 'react';
import './Services.css';
import { FaLaptopCode, FaServer, FaLayerGroup, FaDatabase } from 'react-icons/fa';

const Services = () => {
    const services = [
        {
            icon: <FaLaptopCode />,
            title: 'Frontend Development',
            desc: 'Building responsive, pixel-perfect user interfaces with React, HTML5, and CSS3.',
        },
        {
            icon: <FaServer />,
            title: 'Backend Development',
            desc: 'Developing robust server-side logic and RESTful APIs using Node.js and Express.',
        },
        {
            icon: <FaLayerGroup />,
            title: 'Full Stack MERN Apps',
            desc: 'End-to-end web application development integrating frontend and backend seamlessly.',
        },
        {
            icon: <FaDatabase />,
            title: 'API & Database Design',
            desc: 'Designing efficient database schemas with MongoDB and optimizing data flow.',
        },
    ];

    return (
        <section id="services" className="section services-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">What I Provide</h2>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
