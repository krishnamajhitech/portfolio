import React from 'react';
import './Skills.css';

const Skills = () => {
    const skills = [
        'MongoDB',
        'Express',
        'React',
        'Node.js',
        'JavaScript',
        'HTML',
        'CSS',
    ];

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Develop Skills</h2>
                </div>

                <div className="skills-container">
                    {skills.map((skill, index) => (
                        <div className="skill-badge" key={index}>
                            <span className="skill-name">{skill}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
