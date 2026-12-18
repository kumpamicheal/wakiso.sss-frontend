import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./PortalLogin.css";

const ROLES = [
    { key: "student", label: "Student", href: "/portal/student" },
    { key: "parent", label: "Parent", href: "/portal/parent" },
    { key: "teacher", label: "Teacher", href: "/portal/teacher" },
    { key: "admin", label: "Admin", href: "/portal/admin" },
];

export default function PortalLogin({
                                        role,                       // "student" | "parent" | "teacher" | "admin"
                                        tag,
                                        title,
                                        schoolName = "WAKISO S.S.S",
                                        text,
                                        features = [],
                                        idLabel,
                                        idPlaceholder,
                                        idType = "text",
                                        idAutoComplete = "username",
                                        showHelp = true,            // show "Need help?" line under the form
                                        onLogin,                    // async ({ identifier, password, remember }) => {}
                                    }) {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!identifier.trim() || !password) {
            setError("Please fill in all the fields.");
            return;
        }

        try {
            setLoading(true);
            if (onLogin) {
                await onLogin({ identifier: identifier.trim(), password, remember });
            } else {
                // Demo only: remove this branch when the backend is connected
                console.log(`${role} login`, { identifier, remember });
            }
            // Login succeeded: go to this role's dashboard
            navigate(`/dashboard/${role}`);
        } catch (err) {
            setError(err?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="portal">
            <span className="portal__bubble portal__bubble--sm" aria-hidden="true" />
            <span className="portal__bubble portal__bubble--lg" aria-hidden="true" />

            <div className="portal__inner">

                {/* Left: text */}
                <div className="portal__content">
                    <Link to="/" className="portal__back">
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M15 5l-7 7 7 7"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        Back to website
                    </Link>

                    <span className="portal__tag">{tag}</span>

                    <h1 className="portal__title">
                        <span className="portal__welcome">{title}</span>
                        <span className="portal__school">{schoolName}</span>
                    </h1>

                    <p className="portal__text">{text}</p>

                    <ul className="portal__features">
                        {features.map((f) => (
                            <li key={f}>
                                <span className="portal__check" aria-hidden="true">✓</span>
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right: login card */}
                <div className="portal__visual">
                    <div className="portal__card">

                        <nav className="portal__roles" aria-label="Choose your portal">
                            {ROLES.map((r) => (
                                <Link
                                    key={r.key}
                                    to={r.href}
                                    className={`portal__role ${r.key === role ? "is-active" : ""}`}
                                    aria-current={r.key === role ? "page" : undefined}
                                >
                                    {r.label}
                                </Link>
                            ))}
                        </nav>

                        <h2 className="portal__card-title">Sign in</h2>
                        <p className="portal__card-sub">Enter your details to continue.</p>

                        <form className="portal__form" onSubmit={handleSubmit} noValidate>

                            <label className="portal__field">
                                <span>{idLabel}</span>
                                <input
                                    type={idType}
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    placeholder={idPlaceholder}
                                    autoComplete={idAutoComplete}
                                />
                            </label>

                            <label className="portal__field">
                                <span>Password</span>
                                <div className="portal__password">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                    />
                                    <button
                                        type="button"
                                        className="portal__eye"
                                        onClick={() => setShowPassword((s) => !s)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? (
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c5 0 8.6 4 10 7-.6 1.3-1.6 2.8-3 4M6.6 6.6C4.6 8 3.2 10 2 12c1.4 3 5 7 10 7 1.5 0 2.9-.4 4.1-.9" />
                                            </svg>
                                        ) : (
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <path d="M2 12c1.4-3 5-7 10-7s8.6 4 10 7c-1.4 3-5 7-10 7S3.4 15 2 12Z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </label>

                            <div className="portal__row">
                                <label className="portal__remember">
                                    <input
                                        type="checkbox"
                                        checked={remember}
                                        onChange={(e) => setRemember(e.target.checked)}
                                    />
                                    <span>Remember me</span>
                                </label>
                            </div>

                            {error && (
                                <p className="portal__error" role="alert">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="portal__btn"
                                disabled={loading}
                            >
                                {loading ? "Signing in..." : "Sign In"}
                            </button>
                        </form>

                        {showHelp && (
                            <p className="portal__help">
                                Need help? Contact the school office on{" "}
                                <a href="tel:+256745428615">0745 428 615</a>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}