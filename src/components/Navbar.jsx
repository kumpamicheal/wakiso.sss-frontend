import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import badge from "../img/schoolbadge.png";
import "./Navbar.css";

/*
  to   = opens a separate page (route in App.jsx)
  hash = scrolls to a section on the Home page
*/
const NAV_ITEMS = [
    { label: "Home", hash: "home" },
    { label: "About", hash: "story" },

    {
        label: "Admissions",
        children: [
            { label: "How to Apply", to: "/apply" },
            { label: "Fees", hash: "fees" },
            { label: "Requirements", hash: "requirements" },
        ],
    },

    { label: "Academics", hash: "academics" },
    { label: "News", hash: "news" },
    { label: "Contact", hash: "contact" },

    {
        label: "Portal",
        children: [
            { label: "Student Portal", to: "/portal/student" },
            { label: "Parent Portal", to: "/portal/parent" },
            { label: "Teacher Portal", to: "/portal/teacher" },
            { label: "Admin Portal", to: "/portal/admin" },
        ],
    },
];

// Only the Home sections are tracked while scrolling
const SECTION_IDS = NAV_ITEMS.flatMap((item) =>
    item.children ? item.children : [item]
)
    .filter((i) => i.hash)
    .map((i) => i.hash);

// Turns an item into a router link target
const linkTarget = (item) =>
    item.to ? item.to : { pathname: "/", hash: `#${item.hash}` };

export default function Navbar({
                                   schoolName = "Wakiso S.S.S",
                                   tagline = "To Succeed & Excel",
                               }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [activeId, setActiveId] = useState("home");
    const navRef = useRef(null);
    const location = useLocation();

    const onHome = location.pathname === "/";

    const isActive = (item) =>
        item.to
            ? location.pathname === item.to
            : onHome && activeId === item.hash;

    // Scroll to the section after navigating (e.g. from /apply to /#news)
    useEffect(() => {
        if (location.hash) {
            const id = location.hash.replace("#", "");
            const t = setTimeout(() => {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 50);
            return () => clearTimeout(t);
        }
        window.scrollTo(0, 0);
    }, [location.pathname, location.hash]);

    // Shadow on scroll + highlight the section being viewed (Home only)
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 8);

            if (location.pathname !== "/") {
                setActiveId("");
                return;
            }

            const line = window.scrollY + 140;
            let current = "";
            let best = -Infinity;

            SECTION_IDS.forEach((id) => {
                const el = document.getElementById(id);
                if (!el) return;

                const top = el.getBoundingClientRect().top + window.scrollY;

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
    }, [location.pathname]);

    // Close dropdowns on outside click or Escape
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
                <Link to="/" className="school-nav__brand" onClick={closeAll}>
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
                </Link>

                {/* Navigation Links */}
                <ul className={`school-nav__links ${menuOpen ? "is-open" : ""}`}>
                    {NAV_ITEMS.map((item) => {
                        const groupActive = item.children
                            ? item.children.some((c) => isActive(c))
                            : isActive(item);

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
                                                    <Link
                                                        to={linkTarget(child)}
                                                        className={
                                                            isActive(child) ? "is-active" : ""
                                                        }
                                                        onClick={closeAll}
                                                    >
                                                        {child.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                ) : (
                                    <Link
                                        to={linkTarget(item)}
                                        className={`school-nav__link ${
                                            groupActive ? "is-active" : ""
                                        }`}
                                        onClick={closeAll}
                                    >
                                        {item.label}
                                    </Link>
                                )}
                            </li>
                        );
                    })}

                    {/* Mobile Apply Button */}
                    <li className="school-nav__actions school-nav__actions--mobile">
                        <Link to="/apply" className="school-nav__cta" onClick={closeAll}>
                            Apply Now
                        </Link>
                    </li>
                </ul>

                {/* Desktop Apply Button */}
                <div className="school-nav__actions school-nav__actions--desktop">
                    <Link to="/apply" className="school-nav__cta">
                        Apply Now
                    </Link>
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