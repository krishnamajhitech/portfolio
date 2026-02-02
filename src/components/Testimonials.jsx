import React from 'react';
import './Testimonials.css';
import { FaStar } from 'react-icons/fa';

const Testimonials = () => {
    // Using placeholders for avatars if no user assets provided
    const testimonials = [
        {
            name: 'Mark Cuban',
            role: 'Business Man',
            feedback: 'He is a very particular person who likes to order a nice done. I just told him an idea without any plan, he did his research and made the website with quite a lot of details.',
            image: 'https://placehold.co/100x100?text=Mark'
        },
        {
            name: 'Sarah Jenkins',
            role: 'Product Manager',
            feedback: 'Excellent work! The delivery was on time and the code quality is top-notch. Highly recommended for any MERN stack project.',
            image: 'https://placehold.co/100x100?text=Sarah'
        },
        {
            name: 'John Doe',
            role: 'CEO, TechStart',
            feedback: 'Working with Krishna was a pleasure. He understood our requirements perfectly and delivered a scalable solution.',
            image: 'https://placehold.co/100x100?text=John'
        }
    ];

    return (
        <section id="testimonials" className="section testimonials-section">
            <div className="container">
                <h2 className="section-title text-center">Appreciations From My Clients</h2>

                <div className="testimonials-grid">
                    {testimonials.map((item, index) => (
                        <div className="testimonial-card" key={index}>
                            <img src={item.image} alt={item.name} className="client-avatar" />
                            <div className="stars">
                                {[...Array(5)].map((_, i) => <FaStar key={i} color="#FFD700" />)}
                            </div>
                            <p className="feedback-text">"{item.feedback}"</p>
                            <div className="client-info">
                                <h4 className="client-name">{item.name}</h4>
                                <p className="client-role">{item.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
