import { Link } from "react-router-dom";
import img1 from "../../img/img1.png";
import img2 from "../../img/img2.png";
import img3 from "../../img/img3.png";
import "./Hero.css";

const PHOTOS = [
    { src: img1, alt: "Students of Wakiso S.S.S in class" },
    { src: img2, alt: "Wakiso S.S.S students at school" },
    { src: img3, alt: "Life at Wakiso S.S.S" },
];

export default function Hero({
                                 tag = "Admissions open for 2027",
                                 title = "Welcome to",
                                 schoolName = "WAKISO S.S.S",
                                 motto = "Learn. Lead.",
                                 mottoAccent = "Excel.",
                                 text = "Wakiso S.S.S nurtures disciplined, confident students who go on to succeed in their studies, their careers and their communities.",
                                 whatsapp = "256700000000",
                                 tiktok = "https://www.tiktok.com/@wakiso.senior.sec",
                             }) {
    return (
        <section className="hero" id="home">
            <div className="hero__inner">

                {/* Left: text */}
                <div className="hero__content">
                    <span className="hero__tag">{tag}</span>

                    <h1 className="hero__title">
                        <span className="hero__welcome">{title}</span>
                        <span className="hero__school">{schoolName}</span>
                    </h1>

                    <p className="hero__motto">
                        {motto}{" "}
                        <span className="hero__title-accent">
                            {mottoAccent}
                        </span>
                    </p>

                    <p className="hero__text">{text}</p>

                    <div className="hero__actions">
                        <Link to="/apply#apply" className="hero__btn hero__btn--primary">
                            Apply Now
                        </Link>

                        <a href="#story" className="hero__watch">
                            <span className="hero__play" aria-hidden="true">
                                <svg width="14" height="16" viewBox="0 0 14 16">
                                    <path
                                        d="M1 1.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 1 1.5z"
                                        fill="currentColor"
                                    />
                                </svg>
                            </span>
                            <span>Watch our story</span>
                        </a>
                    </div>
                </div>

                {/* Right: scrapbook collage */}
                <div className="hero__visual">
                    <div className="hero__collage">

                        <span className="hero__bubble hero__bubble--sm" aria-hidden="true" />
                        <span className="hero__bubble hero__bubble--lg" aria-hidden="true" />

                        {PHOTOS.map((photo, i) => (
                            <figure
                                key={photo.src}
                                className={`hero__photo hero__photo--${i + 1}`}
                            >
                                <img src={photo.src} alt={photo.alt} />
                                <span className="hero__tape" aria-hidden="true" />
                            </figure>
                        ))}

                        <div className="hero__card" aria-hidden="true">
                            <span className="hero__card-dot" />
                            <div>
                                <strong>Applications open</strong>
                                <span>Join Senior 1 to Senior 6</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Floating social media buttons */}
            <div className="hero__socials">

                {/* WhatsApp */}
                <a
                    href={`https://wa.me/${whatsapp}`}
                    className="hero__social hero__whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp"
                >
                    <svg viewBox="0 0 32 32" aria-hidden="true">
                        <path
                            fill="currentColor"
                            d="M16 3C9.4 3 4 8.3 4 14.9c0 2.3.7 4.5 1.9 6.4L4 29l7.9-2c1.8 1 3.9 1.5 6.1 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-2 0-3.9-.6-5.5-1.6l-.4-.2-4.1 1 1.1-4-.3-.4a9.7 9.7 0 0 1-1.5-5.2C5.3 9.9 10.1 5.3 16 5.3s10.7 4.6 10.7 9.5S21.9 24.8 16 24.8zm5.6-7.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.4 4.7.8.3 1.4.5 1.8.6.8.2 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4z"
                        />
                    </svg>
                </a>

                {/* TikTok */}
                <a
                    href={tiktok}
                    className="hero__social hero__tiktok"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit us on TikTok"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            fill="currentColor"
                            d="M19.6 7.1a5.4 5.4 0 0 1-3.2-1V15a6.5 6.5 0 1 1-5.6-6.4v3.3a3.2 3.2 0 1 0 2.3 3.1V2h3.3c.2 2.3 1.5 4 3.7 4.5v.6c0 .1 0 0-.5 0z"
                        />
                    </svg>
                </a>

            </div>
        </section>
    );
}