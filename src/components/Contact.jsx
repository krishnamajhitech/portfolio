import React from 'react';
import './Contact.css';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="section contact-section">
            <div className="container contact-container">

                {/* Left Column */}
                <div className="contact-info">
                    <h2 className="section-title">Contact Me</h2>
                    <p className="contact-desc">Let's discuss your project and make it real.</p>

                    <div className="info-item">
                        <div className="icon-box"><FaPhoneAlt /></div>
                        <div>
                            <h4>Phone</h4>
                            <p>+977 9816768262</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="icon-box"><FaEnvelope /></div>
                        <div>
                            <h4>Email</h4>
                            <p>krishna.majhi.tech@gmail.com</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="icon-box"><FaMapMarkerAlt /></div>
                        <div>
                            <h4>Location</h4>
                            <p>Kathmandu, Nepal</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Message Form */}
                <div className="newsletter-wrapper">
                    <div className="newsletter-box">
                        <h3>Send me a Message</h3>
                        <p>Have a question or proposal? Drop me a line!</p>
                        <form className="newsletter-form" action="https://formsubmit.co/krishna.majhi.tech@gmail.com" method="POST">
                            <div className="form-group">
                                <input type="email" name="email" placeholder="Your Email" required className="contact-input" />
                            </div>
                            <div className="form-group">
                                <textarea name="message" rows="4" placeholder="Write your message..." required className="contact-input"></textarea>
                            </div>
                            {/* Removed hidden fields for debugging activation */}
                            {/* <input type="hidden" name="_captcha" value="false" /> */}
                            {/* <input type="hidden" name="_next" value="http://localhost:5173" /> */}

                            <button type="submit" className="send-btn-full">
                                Send Message <FaPaperPlane />
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Contact;
