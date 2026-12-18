import React from "react";
import { Link } from "react-router-dom";
import schoolBadge from "../img/schoolbadge.png";
import "./Footer.css";

const PHONES = [
    { label: "0745 428 615", href: "tel:+256745428615" },
    { label: "0756 149 882", href: "tel:+256756149882" },
];

const TIKTOK_URL = "https://www.tiktok.com/@wakiso.senior.sec";

const quickLinks = [
    { label: "About Us", href: "/#story" },
    { label: "Admissions", href: "/apply" },
    { label: "Academics", href: "/#academics" },
    { label: "News & Events", href: "/#events" },
    { label: "Gallery", href: "/#gallery" },
];

function Footer() {
    // Always the current calendar year, updates automatically on 1 January
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="footer-accent"></div>

            <div className="footer-container">
                <div className="footer-main">

                    {/* School Information */}
                    <div className="footer-column footer-about">
                        <div className="footer-brand">
                            <img
                                src={schoolBadge}
                                alt="Wakiso S.S.S School Badge"
                                className="footer-logo"
                            />

                            <div>
                                <h2>WAKISO S.S.S</h2>
                                <span>Senior Secondary School</span>
                            </div>
                        </div>

                        <p className="footer-description">
                            Wakiso S.S.S is committed to nurturing disciplined,
                            confident and responsible students through quality
                            education, strong values and holistic development.
                        </p>

                        <p className="footer-motto">
                            "Learn. Lead. Excel."
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-column">
                        <h3 className="footer-heading">Quick Links</h3>

                        <ul className="footer-links">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div className="footer-column">
                        <h3 className="footer-heading">Contact Us</h3>

                        <div className="footer-contact-item">
                            <span className="footer-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                                    <circle cx="12" cy="10" r="2.5" />
                                </svg>
                            </span>
                            <p>Wakiso, Uganda</p>
                        </div>

                        <div className="footer-contact-item">
                            <span className="footer-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 18a19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.2 2 2 0 0 1 4.1 1h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.2 9.2a16 16 0 0 0 7.6 7.6l1.8-1.8a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z" />
                                </svg>
                            </span>

                            <div className="footer-phone-list">
                                {PHONES.map((phone) => (
                                    <a key={phone.label} href={phone.href}>
                                        {phone.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Social Media */}
                    <div className="footer-column footer-connect">
                        <h3 className="footer-heading">Connect</h3>

                        <p>
                            Stay connected with our school community
                            through social media.
                        </p>

                        <div className="footer-socials">
                            <a
                                href={TIKTOK_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit Wakiso S.S.S on TikTok"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M19.6 7.1a5.4 5.4 0 0 1-3.2-1V15a6.5 6.5 0 1 1-5.6-6.4v3.3a3.2 3.2 0 1 0 2.3 3.1V2h3.3c.2 2.3 1.5 4 3.7 4.5v.6h-.5Z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <p>
                        © {currentYear} Wakiso S.S.S.
                        All rights reserved.
                    </p>

                    <div className="footer-bottom-links">
                        <a href="#privacy">Privacy</a>
                        <a href="#terms">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;