
import "./About.css";
import chargingBuffalo from "../../img/charging-buffalo.png";

// School contact details
const PHONES = [
    { label: "0745 428 615", href: "tel:+256745428615" },
    { label: "0756 149 882", href: "tel:+256756149882" },
];

const TIKTOK_URL = "https://www.tiktok.com/@wakiso.senior.sec";

const PILLARS = [
    {
        title: "Quality Education",
        text: "Providing a supportive learning environment where students develop knowledge, skills and confidence.",
        icon: (
            <>
                <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
                <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
            </>
        ),
    },
    {
        title: "Discipline",
        text: "Encouraging respect, responsibility and good conduct in every student's daily life.",
        icon: (
            <>
                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
                <path d="M8.5 12l2.5 2.5 4.5-5" />
            </>
        ),
    },
    {
        title: "Excellence",
        text: "Inspiring students to work hard, discover their abilities and strive for success.",
        icon: (
            <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />
        ),
    },
];

function TikTokIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            width="25"
            height="25"
            aria-hidden="true"
        >
            <path
                fill="#25F4EE"
                d="M19.6 7.4c-1.5-.1-2.7-1.1-3.2-2.5-.1-.4-.2-.8-.2-1.2h-3.4v12.1c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5c.3 0 .6.1.9.2V10c-.3 0-.6-.1-.9-.1-3.3 0-5.9 2.6-5.9 5.9s2.6 5.9 5.9 5.9 5.9-2.6 5.9-5.9V9.5c1.1.8 2.4 1.3 3.8 1.3V7.4h-.4z"
            />
            <path
                fill="#FE2C55"
                transform="translate(1.1 0)"
                d="M19.6 7.4c-1.5-.1-2.7-1.1-3.2-2.5-.1-.4-.2-.8-.2-1.2h-3.4v12.1c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5c.3 0 .6.1.9.2V10c-.3 0-.6-.1-.9-.1-3.3 0-5.9 2.6-5.9 5.9s2.6 5.9 5.9 5.9 5.9-2.6 5.9-5.9V9.5c1.1.8 2.4 1.3 3.8 1.3V7.4h-.4z"
            />
            <path
                fill="currentColor"
                d="M19.6 7.4c-1.5-.1-2.7-1.1-3.2-2.5-.1-.4-.2-.8-.2-1.2h-3.4v12.1c0 1.4-1.1 2.5-2.5 2.5S8 17.2 8 15.8s1.1-2.5 2.5-2.5c.3 0 .6.1.9.2V10c-.3 0-.6-.1-.9-.1-3.3 0-5.9 2.6-5.9 5.9s2.6 5.9 5.9 5.9 5.9-2.6 5.9-5.9V9.5c1.1.8 2.4 1.3 3.8 1.3V7.4h-.4z"
            />
        </svg>
    );
}

export default function About() {
    return (
        <section className="about" id="story">
            <div className="about__inner">

                {/* School introduction and mascot */}
                <div className="about__hero">

                    <header className="about__intro">
                        <span className="about__eyebrow">
                            ABOUT OUR SCHOOL
                        </span>

                        <h2 className="about__title">
                            Building Bright Futures
                        </h2>

                        <p className="about__lead">
                            Wakiso Senior Secondary School is committed
                            to providing quality education built on
                            discipline and excellence. Our motto,
                            <strong> To Succeed &amp; Excel</strong>,
                            reflects our commitment to helping students
                            achieve their academic and personal goals.
                        </p>

                        <span className="about__mascot-name">
                            The Charging Buffalo
                        </span>
                    </header>

                    <div className="about__mascot">
                        <img
                            src={chargingBuffalo}
                            alt="The Charging Buffalo - Wakiso S.S.S Mascot"
                            className="about__mascot"
                        />
                    </div>

                </div>

                {/* School values */}
                <div className="about__pillars" id="values">
                    {PILLARS.map((p, i) => (
                        <article
                            key={p.title}
                            className={`about__pillar about__pillar--${i + 1}`}
                        >
                            <span className="about__icon">
                                <svg
                                    width="26"
                                    height="26"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    {p.icon}
                                </svg>
                            </span>

                            <div>
                                <h3>{p.title}</h3>
                                <p>{p.text}</p>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Admissions and TikTok */}
                <div className="about__row">

                    <article className="about__enrol">
                        <span className="about__section-label">
                            JOIN OUR SCHOOL
                        </span>

                        <h3>Admissions Are Open</h3>

                        <p>
                            Interested in joining Wakiso Senior
                            Secondary School? Contact us for
                            admission information and enquiries.
                        </p>

                        <div className="about__calls">
                            {PHONES.map((ph) => (
                                <a
                                    key={ph.href}
                                    href={ph.href}
                                    className="about__call"
                                >
                                    {ph.label}
                                </a>
                            ))}
                        </div>
                    </article>

                    <article className="about__social">
                        <div>
                            <span className="about__section-label">
                                STAY CONNECTED
                            </span>

                            <h3>Follow Us on TikTok</h3>

                            <p>
                                Discover our school activities,
                                student moments and latest updates.
                            </p>

                            <a
                                href={TIKTOK_URL}
                                className="about__follow"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow Wakiso Senior Secondary School on TikTok"
                            >
                                <TikTokIcon />
                                <span>Follow Us</span>
                            </a>
                        </div>
                    </article>

                </div>
            </div>
        </section>
    );
}
