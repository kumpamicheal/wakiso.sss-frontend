import { createContext, useContext, useState } from "react";
import "./Apply.css";

// School contact details (same as Footer / About)
const PHONES = [
    { label: "0745 428 615", href: "tel:+256745428615" },
    { label: "0756 149 882", href: "tel:+256756149882" },
];

// Where the form is sent. Leave empty until the Flask backend is ready.
// Example: "http://localhost:5000/api/applications"
const API_URL = "";

// The requirements guide. Put the PDF in your project's public/ folder.
const PDF_URL = `${import.meta.env.BASE_URL}Wakiso-SSS-Admissions-Guide.pdf`;

const GRADES = [
    "Senior 1",
    "Senior 2",
    "Senior 3",
    "Senior 4",
    "Senior 5",
    "Senior 6",
];

const STEPS = [
    {
        title: "Read the requirements",
        text: "Open the admissions guide (PDF) to see what each class needs.",
    },
    {
        title: "Fill in the form",
        text: "Enter the student and parent details and upload the documents.",
    },
    {
        title: "Send your application",
        text: "The school admin receives it and calls to confirm the next steps.",
    },
    {
        title: "Get the decision",
        text: "If accepted, you receive an admission letter and reporting date.",
    },
];

const DOCS = [
    { name: "birthCertificate", label: "Birth certificate", required: true },
    { name: "reportCard", label: "Previous report card", hint: "If applying for Senior 2 and above" },
    { name: "immunization", label: "Immunization records" },
];

const MAX_MB = 5;
const ALLOWED = ["application/pdf", "image/jpeg", "image/png"];

const INITIAL = {
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    grade: "",
    previousSchool: "",
    parentFirstName: "",
    parentLastName: "",
    parentEmail: "",
    parentPhone: "",
    parentAddress: "",
    parentOccupation: "",
    emergencyName: "",
    emergencyPhone: "",
    emergencyRelationship: "",
    medicalConditions: "",
    allergies: "",
    notes: "",
};

const FormContext = createContext(null);

// Reusable text / select / textarea field.
// Defined outside Apply so inputs keep focus while typing.
function Field({ name, label, required, type = "text", full, children, as, rows, placeholder, autoComplete }) {
    const { values, errors, setField } = useContext(FormContext);

    return (
        <div
            className={`apply__field ${full ? "apply__field--full" : ""} ${
                errors[name] ? "apply__field--error" : ""
            }`}
        >
            <label htmlFor={name}>
                {label}
                {required && <span aria-hidden="true"> *</span>}
            </label>

            {as === "select" ? (
                <select
                    id={name}
                    name={name}
                    value={values[name]}
                    onChange={setField}
                    aria-invalid={!!errors[name]}
                >
                    {children}
                </select>
            ) : as === "textarea" ? (
                <textarea
                    id={name}
                    name={name}
                    rows={rows || 3}
                    value={values[name]}
                    onChange={setField}
                    placeholder={placeholder}
                />
            ) : (
                <input
                    id={name}
                    name={name}
                    type={type}
                    value={values[name]}
                    onChange={setField}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={!!errors[name]}
                />
            )}

            {errors[name] && <span className="apply__error">{errors[name]}</span>}
        </div>
    );
}

export default function Apply() {
    const [values, setValues] = useState(INITIAL);
    const [files, setFiles] = useState({});
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
    const [openedGuide, setOpenedGuide] = useState(false);
    const [confirmed, setConfirmed] = useState(false);
    const [started, setStarted] = useState(false);

    const setField = (e) => {
        const { name, value } = e.target;
        setValues((v) => ({ ...v, [name]: value }));
        setErrors((er) => ({ ...er, [name]: undefined }));
    };

    const setFile = (e) => {
        const { name, files: picked } = e.target;
        const file = picked[0];

        if (!file) {
            setFiles((f) => ({ ...f, [name]: undefined }));
            return;
        }

        if (!ALLOWED.includes(file.type)) {
            setErrors((er) => ({ ...er, [name]: "Use a PDF, JPG or PNG file." }));
            e.target.value = "";
            return;
        }

        if (file.size > MAX_MB * 1024 * 1024) {
            setErrors((er) => ({ ...er, [name]: `File is larger than ${MAX_MB}MB.` }));
            e.target.value = "";
            return;
        }

        setFiles((f) => ({ ...f, [name]: file }));
        setErrors((er) => ({ ...er, [name]: undefined }));
    };

    const validate = () => {
        const required = {
            firstName: "Enter the student's first name.",
            lastName: "Enter the student's last name.",
            dob: "Choose the date of birth.",
            gender: "Choose a gender.",
            grade: "Choose the class applying for.",
            parentFirstName: "Enter the parent or guardian's first name.",
            parentLastName: "Enter the parent or guardian's last name.",
            parentEmail: "Enter an email address.",
            parentPhone: "Enter a phone number.",
            parentAddress: "Enter the home address.",
            emergencyName: "Enter the emergency contact's name.",
            emergencyPhone: "Enter the emergency contact's phone number.",
            emergencyRelationship: "Enter how they are related to the student.",
        };

        const next = {};
        Object.entries(required).forEach(([key, message]) => {
            if (!String(values[key]).trim()) next[key] = message;
        });

        if (values.parentEmail && !/^\S+@\S+\.\S+$/.test(values.parentEmail)) {
            next.parentEmail = "Enter a valid email address.";
        }

        if (!files.birthCertificate) {
            next.birthCertificate = "Upload the birth certificate.";
        }

        return next;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const found = validate();
        setErrors((prev) => ({ ...prev, ...found }));

        if (Object.keys(found).length > 0) {
            const first = document.querySelector(".apply__field--error");
            if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        setStatus("sending");

        const body = new FormData();
        Object.entries(values).forEach(([k, v]) => body.append(k, v));
        Object.entries(files).forEach(([k, f]) => f && body.append(k, f));

        try {
            if (API_URL) {
                const res = await fetch(API_URL, { method: "POST", body });
                if (!res.ok) throw new Error("Request failed");
            } else {
                // No backend yet: log so you can see what would be sent
                console.log("Application (not sent, API_URL is empty):", values, files);
            }
            setStatus("sent");
        } catch {
            setStatus("failed");
        }
    };

    const startAgain = () => {
        setValues(INITIAL);
        setFiles({});
        setErrors({});
        setStatus("idle");
        setOpenedGuide(false);
        setConfirmed(false);
        setStarted(false);
    };

    const continueToForm = () => {
        setStarted(true);
        setTimeout(() => {
            const el = document.getElementById("apply-form-top");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
    };

    return (
        <section
            className="apply"
            id="apply"
        >
            <div className="apply__inner">

                {/* Heading */}
                <header className="apply__head">
                    <span className="apply__eyebrow">Admissions</span>
                    <h2 className="apply__title">How to apply to Wakiso S.S.S</h2>
                    <p className="apply__lead">
                        Applying takes about ten minutes. Complete the form online,
                        upload the documents and we will contact you about the next steps.
                    </p>
                </header>

                {/* Steps */}
                <ol className="apply__steps">
                    {STEPS.map((s, i) => (
                        <li key={s.title} className="apply__step">
                            <span className="apply__step-no">{i + 1}</span>
                            <div>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="apply__layout">

                    {/* Form or confirmation */}
                    {status === "sent" ? (
                        <div className="apply__done" role="status">
                            <span className="apply__done-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="34" height="34" fill="none"
                                     stroke="currentColor" strokeWidth="2.2"
                                     strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                                </svg>
                            </span>
                            <h3>Application received</h3>
                            <p>
                                Thank you for applying for{" "}
                                <strong>{values.grade}</strong> at Wakiso S.S.S.
                                We will call {values.parentFirstName} on{" "}
                                <strong>{values.parentPhone}</strong> to confirm the next steps.
                            </p>
                            <button type="button" className="apply__btn apply__btn--ghost" onClick={startAgain}>
                                Apply for another student
                            </button>
                        </div>
                    ) : !started ? (
                        <div className="apply__gate">
                            <span className="apply__gate-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="30" height="30" fill="none"
                                     stroke="currentColor" strokeWidth="1.9"
                                     strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                                    <path d="M14 3v5h5M9 13h6M9 17h6" />
                                </svg>
                            </span>

                            <h3>Read the requirements first</h3>
                            <p>
                                The admissions guide lists the documents and requirements
                                for each class. Read it online or download it to keep, then continue to the application form.
                            </p>

                            <div className="apply__gate-actions">
                                <a
                                    href={PDF_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="apply__btn apply__btn--ghost"
                                    onClick={() => setOpenedGuide(true)}
                                >
                                    Read the requirements (PDF)
                                </a>

                                <a
                                    href={PDF_URL}
                                    download="Wakiso-SSS-Admissions-Guide.pdf"
                                    className="apply__btn apply__btn--ghost"
                                    onClick={() => setOpenedGuide(true)}
                                >
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none"
                                         stroke="currentColor" strokeWidth="2.2"
                                         strokeLinecap="round" strokeLinejoin="round"
                                         aria-hidden="true">
                                        <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
                                    </svg>
                                    Download
                                </a>
                            </div>

                            <label className={`apply__confirm ${!openedGuide ? "is-disabled" : ""}`}>
                                <input
                                    type="checkbox"
                                    checked={confirmed}
                                    disabled={!openedGuide}
                                    onChange={(e) => setConfirmed(e.target.checked)}
                                />
                                <span>I have read the requirements and my documents are ready.</span>
                            </label>

                            <button
                                type="button"
                                className="apply__btn apply__btn--primary"
                                disabled={!openedGuide || !confirmed}
                                onClick={continueToForm}
                            >
                                Continue to the application form
                            </button>

                            {!openedGuide && (
                                <small className="apply__gate-note">
                                    Open or download the PDF first to unlock the form.
                                </small>
                            )}
                        </div>
                    ) : (
                        <FormContext.Provider value={{ values, errors, setField }}>
                        <form className="apply__form" id="apply-form-top" onSubmit={handleSubmit} noValidate>

                            {/* Student */}
                            <fieldset className="apply__group">
                                <legend>Student information</legend>
                                <p className="apply__group-note">The student's personal details.</p>

                                <div className="apply__grid">
                                    <Field name="firstName" label="First name" required autoComplete="given-name" />
                                    <Field name="lastName" label="Last name" required autoComplete="family-name" />
                                    <Field name="dob" label="Date of birth" type="date" required />
                                    <Field name="gender" label="Gender" as="select" required>
                                        <option value="">Select gender</option>
                                        <option>Male</option>
                                        <option>Female</option>
                                    </Field>
                                </div>
                            </fieldset>

                            {/* Academic */}
                            <fieldset className="apply__group">
                                <legend>Academic information</legend>
                                <p className="apply__group-note">The class and the school the student is coming from.</p>

                                <div className="apply__grid">
                                    <Field name="grade" label="Class applying for" as="select" required>
                                        <option value="">Select a class</option>
                                        {GRADES.map((g) => (
                                            <option key={g}>{g}</option>
                                        ))}
                                    </Field>
                                    <Field
                                        name="previousSchool"
                                        label="Previous school"
                                        placeholder="Leave empty if not applicable"
                                    />
                                </div>
                            </fieldset>

                            {/* Parent */}
                            <fieldset className="apply__group">
                                <legend>Parent or guardian</legend>
                                <p className="apply__group-note">The main person we will contact.</p>

                                <div className="apply__grid">
                                    <Field name="parentFirstName" label="First name" required />
                                    <Field name="parentLastName" label="Last name" required />
                                    <Field name="parentEmail" label="Email address" type="email" required autoComplete="email" />
                                    <Field name="parentPhone" label="Phone number" type="tel" required placeholder="07XX XXX XXX" autoComplete="tel" />
                                    <Field name="parentAddress" label="Home address" required full />
                                    <Field name="parentOccupation" label="Occupation" full />
                                </div>
                            </fieldset>

                            {/* Emergency */}
                            <fieldset className="apply__group">
                                <legend>Emergency contact</legend>
                                <p className="apply__group-note">Someone else we can reach if the parent is unavailable.</p>

                                <div className="apply__grid">
                                    <Field name="emergencyName" label="Full name" required />
                                    <Field name="emergencyPhone" label="Phone number" type="tel" required />
                                    <Field name="emergencyRelationship" label="Relationship to student" required full />
                                </div>
                            </fieldset>

                            {/* Medical */}
                            <fieldset className="apply__group">
                                <legend>Medical information</legend>
                                <p className="apply__group-note">Helps the school look after the student's health.</p>

                                <div className="apply__grid">
                                    <Field name="medicalConditions" label="Medical conditions" as="textarea" full />
                                    <Field name="allergies" label="Allergies" as="textarea" full />
                                </div>
                            </fieldset>

                            {/* Documents */}
                            <fieldset className="apply__group">
                                <legend>Documents</legend>
                                <p className="apply__group-note">
                                    PDF, JPG or PNG. Maximum {MAX_MB}MB for each file.
                                </p>

                                <div className="apply__docs">
                                    {DOCS.map((d) => (
                                        <div
                                            key={d.name}
                                            className={`apply__doc ${errors[d.name] ? "apply__field--error" : ""}`}
                                        >
                                            <div className="apply__doc-text">
                                                <label htmlFor={d.name}>
                                                    {d.label}
                                                    {d.required && <span aria-hidden="true"> *</span>}
                                                </label>
                                                {d.hint && <small>{d.hint}</small>}
                                                {files[d.name] && (
                                                    <span className="apply__file-name">{files[d.name].name}</span>
                                                )}
                                                {errors[d.name] && (
                                                    <span className="apply__error">{errors[d.name]}</span>
                                                )}
                                            </div>

                                            <input
                                                id={d.name}
                                                name={d.name}
                                                type="file"
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                onChange={setFile}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </fieldset>

                            {/* Notes */}
                            <fieldset className="apply__group">
                                <legend>Additional notes</legend>
                                <div className="apply__grid">
                                    <Field
                                        name="notes"
                                        label="Anything else we should know?"
                                        as="textarea"
                                        rows={4}
                                        full
                                    />
                                </div>
                            </fieldset>

                            {status === "failed" && (
                                <p className="apply__alert" role="alert">
                                    We could not send your application. Check your internet
                                    connection and try again, or call the school on {PHONES[0].label}.
                                </p>
                            )}

                            <button
                                type="submit"
                                className="apply__btn apply__btn--primary"
                                disabled={status === "sending"}
                            >
                                {status === "sending" ? "Sending…" : "Send application"}
                            </button>
                        </form>
                        </FormContext.Provider>
                    )}

                    {/* Side help */}
                    <aside className="apply__aside">
                        <div className="apply__help">
                            <h3>Need help applying?</h3>
                            <p>Call the school office and we will guide you through the form.</p>

                            <div className="apply__calls">
                                {PHONES.map((p) => (
                                    <a key={p.href} href={p.href}>
                                        {p.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="apply__keep">
                            <h3>Have these ready</h3>
                            <ul>
                                <li>Birth certificate</li>
                                <li>Last school report (Senior 2 and above)</li>
                                <li>Immunization card</li>
                                <li>Parent or guardian's phone number</li>
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}