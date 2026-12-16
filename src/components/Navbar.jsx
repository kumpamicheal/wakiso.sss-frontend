
import { useState, useEffect, useRef } from "react";
import badge from "../img/schoolbadge.png";
import "./Navbar.css";

const NAV_ITEMS = [
    { label: "Home", href: "#home" },

    // About is now a direct link (no dropdown)
    { label: "About", href: "#story" },

    // Keep Admissions dropdown
    {
        label: "Admissions",
        children: [
            { label: "How to Apply", href: "#apply" },
            { label: "Fees", href: "#fees" },
            { label: "Requirements", href: "#requirements" },
        ],
    },

    { label: "Academics", href: "#academics" },
    { label: "News", href: "#news" },
    { label: "Contact", href: "#contact" },

    // Keep Portal dropdown
    {
        label: "Portal",
        children: [
            { label: "Student Portal", href: "#student-portal" },
            { label: "Teacher Portal", href: "#teacher-portal" },
            { label: "Admin Portal", href: "#admin-portal" },
        ],
    },
];

const SECTION_IDS = NAV_ITEMS.flatMap((item) =>
    item.children ? item.children.map((c) => c.href) : [item.href]
).map((href) => href.replace("#", ""));

export default function Navbar({
                                   schoolName = "Wakiso S.S.S",
                                   tagline = "To Succeed & Excel",
                               }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [activeId, setActiveId] = useState("home");
    const navRef = useRef(null);

    const isActive = (href) => activeId === href.replace("#", "");

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 8);

            const line = window.scrollY + 140;
            let current = "";
            let best = -Infinity;

            SECTION_IDS.forEach((id) => {
                const el = document.getElementById(id);
                if (!el) return;

                const top =
                    el.getBoundingClientRect().top + window.scrollY;

                if (top <= line && top > best) {
                    best = top;
                    current = id;
                }
            });

            setActiveId(current);
        };

        onScroll();

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    useEffect(() => {
        const onClick = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setOpenDropdown(null);
            }
        };

        const onKey = (e) => {
            if (e.key === "Escape") {
                setOpenDropdown(null);
                setMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);

        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, []);

    const closeAll = () => {
        setMenuOpen(false);
        setOpenDropdown(null);
    };

    return (
        <header className={`school-nav ${scrolled ? "school-nav--scrolled" : ""}`}>
            <nav className="school-nav__inner" ref={navRef} aria-label="Main">

                {/* School Branding */}
                <a href="#home" className="school-nav__brand" onClick={closeAll}>
                    <img
                        src={badge}
                        alt={`${schoolName} badge`}
                        className="school-nav__badge"
                    />

                    <span className="school-nav__divider" aria-hidden="true" />

                    <span className="school-nav__brand-text">
                        <span className="school-nav__name">{schoolName}</span>
                        <span className="school-nav__tagline">{tagline}</span>
                    </span>
                </a>

                {/* Navigation Links */}
                <ul className={`school-nav__links ${menuOpen ? "is-open" : ""}`}>
                    {NAV_ITEMS.map((item) => {
                        const groupActive = item.children
                            ? item.children.some((c) => isActive(c.href))
                            : isActive(item.href);

                        return (
                            <li
                                key={item.label}
                                className={`school-nav__item ${
                                    openDropdown === item.label ? "is-open" : ""
                                }`}
                            >
                                {item.children ? (
                                    <>
                                        <button
                                            type="button"
                                            className={`school-nav__link school-nav__link--btn ${
                                                groupActive ? "is-active" : ""
                                            }`}
                                            aria-expanded={openDropdown === item.label}
                                            aria-haspopup="true"
                                            onClick={() =>
                                                setOpenDropdown(
                                                    openDropdown === item.label
                                                        ? null
                                                        : item.label
                                                )
                                            }
                                        >
                                            {item.label}

                                            <svg
                                                className="school-nav__caret"
                                                width="10"
                                                height="6"
                                                viewBox="0 0 10 6"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M1 1l4 4 4-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </button>

                                        <ul className="school-nav__dropdown">
                                            {item.children.map((child) => (
                                                <li key={child.label}>
                                                    <a
                                                        href={child.href}
                                                        className={
                                                            isActive(child.href)
                                                                ? "is-active"
                                                                : ""
                                                        }
                                                        onClick={closeAll}
                                                    >
                                                        {child.label}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                ) : (
                                    <a
                                        href={item.href}
                                        className={`school-nav__link ${
                                            groupActive ? "is-active" : ""
                                        }`}
                                        onClick={closeAll}
                                    >
                                        {item.label}
                                    </a>
                                )}
                            </li>
                        );
                    })}

                    {/* Mobile Apply Button */}
                    <li className="school-nav__actions school-nav__actions--mobile">
                        <a href="#apply" className="school-nav__cta" onClick={closeAll}>
                            Apply Now
                        </a>
                    </li>
                </ul>

                {/* Desktop Apply Button */}
                <div className="school-nav__actions school-nav__actions--desktop">
                    <a href="#apply" className="school-nav__cta">
                        Apply Now
                    </a>
                </div>

                {/* Mobile Menu */}
                <button
                    type="button"
                    className={`school-nav__toggle ${menuOpen ? "is-open" : ""}`}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((o) => !o)}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </nav>
        </header>
    );
}
