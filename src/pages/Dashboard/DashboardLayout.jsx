import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import badge from "../../img/schoolbadge.png";
import { gradeOf, gradeTone } from "./dashData";
import "./Dashboard.css";

const ICONS = {
    home: "M3 11l9-8 9 8M5 10v10h14V10",
    results: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    report: "M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6",
    news: "M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0",
    fees: "M3 7h18v12H3zM3 7l3-3h12l3 3M16 13h2",
    marks: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    users: "M16 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 20v-2a4 4 0 0 0-3-3.9M15 3.2a3.5 3.5 0 0 1 0 6.6",
    cap: "M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5",
    board: "M3 4h18v12H3zM8 20h8M12 16v4",
    logout: "M9 21H5V3h4M16 17l5-5-5-5M21 12H9",
    menu: "M4 6h16M4 12h16M4 18h16",
};

function Icon({ name }) {
    return (
        <svg viewBox="0 0 24 24" className="dash-icon" aria-hidden="true">
            <path d={ICONS[name]} />
        </svg>
    );
}

export default function DashboardLayout({
                                            roleLabel,
                                            userName,
                                            userMeta,
                                            nav,
                                            active,
                                            onChange,
                                            loginPath,
                                            children,
                                        }) {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const current = nav.find((n) => n.key === active);
    const initials = userName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();

    const go = (key) => {
        onChange(key);
        setOpen(false);
    };

    const logout = () => {
        // When the backend is ready, clear the session or token here first
        navigate(loginPath || "/portal", { replace: true });
    };

    return (
        <div className="dash">
            {open && <div className="dash__scrim" onClick={() => setOpen(false)} />}

            <aside className={`dash__side ${open ? "is-open" : ""}`}>
                <Link to="/" className="dash__brand">
                    <img src={badge} alt="Wakiso S.S.S badge" />
                    <span>
                        <strong>Wakiso S.S.S</strong>
                        <small>{roleLabel} Portal</small>
                    </span>
                </Link>

                <nav className="dash__nav" aria-label={`${roleLabel} menu`}>
                    {nav.map((item) => (
                        <button
                            key={item.key}
                            type="button"
                            className={`dash__nav-btn ${item.key === active ? "is-active" : ""}`}
                            onClick={() => go(item.key)}
                        >
                            <Icon name={item.icon} />
                            {item.label}
                        </button>
                    ))}
                </nav>

                <button type="button" className="dash__logout" onClick={logout}>
                    <Icon name="logout" />
                    Log out
                </button>
            </aside>

            <div className="dash__main">
                <header className="dash__top">
                    <button
                        type="button"
                        className="dash__menu"
                        aria-label="Open menu"
                        onClick={() => setOpen(true)}
                    >
                        <Icon name="menu" />
                    </button>

                    <h1>{current?.label}</h1>

                    <div className="dash__user">
                        <span className="dash__avatar">{initials}</span>
                        <div>
                            <strong>{userName}</strong>
                            <small>{userMeta}</small>
                        </div>
                    </div>
                </header>

                <main className="dash__content">{children}</main>
            </div>
        </div>
    );
}

/* ---------- Small shared pieces ---------- */

export function Panel({ title, action, children }) {
    return (
        <section className="dash-panel">
            {(title || action) && (
                <header className="dash-panel__head">
                    <h2>{title}</h2>
                    {action}
                </header>
            )}
            {children}
        </section>
    );
}

export function StatCard({ label, value, hint, tone = "blue" }) {
    return (
        <div className={`dash-stat dash-stat--${tone}`}>
            <span className="dash-stat__label">{label}</span>
            <strong className="dash-stat__value">{value}</strong>
            {hint && <span className="dash-stat__hint">{hint}</span>}
        </div>
    );
}

export function Badge({ tone = "ok", children }) {
    return <span className={`dash-badge dash-badge--${tone}`}>{children}</span>;
}

export function ResultsTable({ rows }) {
    return (
        <div className="dash-table-wrap">
            <table className="dash-table">
                <thead>
                <tr>
                    <th>Subject</th>
                    <th>CA /40</th>
                    <th>Exam /60</th>
                    <th>Total /100</th>
                    <th>Grade</th>
                </tr>
                </thead>
                <tbody>
                {rows.map((r) => {
                    const total = r.ca + r.exam;
                    const grade = gradeOf(total);
                    return (
                        <tr key={r.subject}>
                            <td>{r.subject}</td>
                            <td>{r.ca}</td>
                            <td>{r.exam}</td>
                            <td><strong>{total}</strong></td>
                            <td><Badge tone={gradeTone(grade)}>{grade}</Badge></td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
}

export function NewsList({ items, onDelete }) {
    if (!items.length) return <p className="dash-empty">Nothing posted yet.</p>;

    return (
        <ul className="dash-news">
            {items.map((n) => (
                <li key={n.id}>
                    <div className="dash-news__meta">
                        <Badge tone="blue">{n.tag}</Badge>
                        <span>{n.date}</span>
                    </div>
                    <h3>{n.title}</h3>
                    <p>{n.body}</p>
                    {onDelete && (
                        <button
                            type="button"
                            className="dash-link dash-link--danger"
                            onClick={() => onDelete(n.id)}
                        >
                            Delete
                        </button>
                    )}
                </li>
            ))}
        </ul>
    );
}