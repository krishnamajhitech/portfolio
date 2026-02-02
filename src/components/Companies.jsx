import React from 'react';
import './Companies.css';
import { SiNetflix, SiAmazon, SiDhl } from 'react-icons/si';
import { FaBuilding } from 'react-icons/fa'; // Fallback

const Companies = () => {
    // Note: SiOdoo and SiHsbc might not exist in all versions, using text fallback or generic icons if needed.
    // I'll stick to text styling for reliability if icons fail, but let's try mixing.
    // Actually, simple text logos in grayscale often look cleaner without specific SVGs.
    // I will use text for simplicity and ensuring it matches the "Logos displayed in grayscale" requirement by applying style to text or icons.

    // Using a list for cleaner rendering.
    const companies = [
        { name: 'Netflix', icon: <SiNetflix /> },
        { name: 'Amazon', icon: <SiAmazon /> },
        { name: 'Odoo', icon: null }, // Odoo might be in newer icon sets, but keeping safe.
        { name: 'HSBC', icon: null },
        { name: 'DHL', icon: <SiDhl /> }
    ];

    return (
        <section className="companies-section">
            <div className="container">
                <h2 className="section-title companies-title">Companies I Have Worked With</h2>
                <div className="companies-grid">
                    {companies.map((company, index) => (
                        <div className="company-logo" key={index}>
                            {company.icon ? (
                                <span className="company-icon">{company.icon}</span>
                            ) : (
                                <span className="company-text">{company.name}</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Companies;
