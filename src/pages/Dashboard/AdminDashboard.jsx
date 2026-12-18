import { useMemo, useState } from "react";
import DashboardLayout, { Panel, StatCard, NewsList } from "./DashboardLayout";
import { STUDENTS, TEACHERS, PARENTS, NEWS, FEES, formatUGX } from "./dashData";
import "./admin-fees.css";

const NAV = [
    { key: "overview", label: "Overview", icon: "home" },
    { key: "students", label: "Students", icon: "cap" },
    { key: "teachers", label: "Teachers", icon: "board" },
    { key: "parents", label: "Parents", icon: "users" },
    { key: "fees", label: "Fees", icon: "fees" },
    { key: "news", label: "News & Notices", icon: "news" },
];

const ADMIN = { name: "School Admin", id: "ADM-001" };
const TERMS = FEES.map((fee) => fee.term);

const makeFeeKey = (className, term) => `${className}::${term}`;

const getStudentFeeSummary = (student, term, feeSchedule, payments) => {
    const expected = Number(feeSchedule[makeFeeKey(student.cls, term)] || 0);
    const paid = payments
        .filter(
            (payment) =>
                payment.studentId === student.id &&
                payment.className === student.cls &&
                payment.term === term &&
                payment.status === "Confirmed"
        )
        .reduce((total, payment) => total + Number(payment.amount || 0), 0);

    return {
        expected,
        paid,
        balance: Math.max(expected - paid, 0),
        status:
            expected === 0
                ? "Fee not set"
                : paid >= expected
                    ? "Paid"
                    : paid > 0
                        ? "Partially paid"
                        : "Unpaid",
    };
};

export default function AdminDashboard() {
    const [tab, setTab] = useState("overview");
    const [students, setStudents] = useState(STUDENTS);
    const [teachers, setTeachers] = useState(TEACHERS);
    const [parents, setParents] = useState(PARENTS);
    const [news, setNews] = useState(NEWS);
    const [form, setForm] = useState({ title: "", body: "", tag: "Notice" });

    // Fee schedules are configured separately for every class and term.
    // They start at zero so the demo does not invent the school's actual fees.
    const classes = useMemo(
        () => [...new Set(students.map((student) => student.cls).filter(Boolean))].sort(),
        [students]
    );
    const [feeSchedule, setFeeSchedule] = useState({});
    const [selectedClass, setSelectedClass] = useState(STUDENTS[0]?.cls || "");
    const [selectedTerm, setSelectedTerm] = useState(TERMS[0] || "Term 1");
    const [feeSaved, setFeeSaved] = useState("");

    // Each confirmed payment is added as a new transaction; earlier entries are kept.
    const [payments, setPayments] = useState([]);
    const [studentSearch, setStudentSearch] = useState("");
    const [selectedStudentId, setSelectedStudentId] = useState("");
    const [paymentForm, setPaymentForm] = useState({
        amount: "",
        method: "Cash",
        reference: "",
        date: new Date().toISOString().slice(0, 10),
        note: "",
    });
    const [paymentMessage, setPaymentMessage] = useState("");

    const classStudents = students.filter((student) => student.cls === selectedClass);
    const filteredStudents = classStudents.filter((student) =>
        `${student.name} ${student.id}`
            .toLowerCase()
            .includes(studentSearch.toLowerCase())
    );
    const selectedStudent = students.find(
        (student) => student.id === selectedStudentId
    );

    const selectedFee = Number(
        feeSchedule[makeFeeKey(selectedClass, selectedTerm)] || 0
    );

    const selectedSummary = selectedStudent
        ? getStudentFeeSummary(selectedStudent, selectedTerm, feeSchedule, payments)
        : null;

    const configuredFeeCount = Object.values(feeSchedule).filter(
        (amount) => Number(amount) > 0
    ).length;

    const addNews = (e) => {
        e.preventDefault();
        if (!form.title.trim() || !form.body.trim()) return;

        setNews((items) => [
            {
                id: Date.now(),
                date: new Date().toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                }),
                ...form,
            },
            ...items,
        ]);
        setForm({ title: "", body: "", tag: "Notice" });
    };

    const saveClassFee = (e) => {
        e.preventDefault();

        if (!selectedClass || !selectedTerm) {
            setFeeSaved("Choose a class and term first.");
            return;
        }

        const amount = Number(feeSchedule[makeFeeKey(selectedClass, selectedTerm)] || 0);
        if (!Number.isFinite(amount) || amount < 0) {
            setFeeSaved("Enter a valid fee amount.");
            return;
        }

        // Replace this local update with your backend save request.
        setFeeSchedule((current) => ({
            ...current,
            [makeFeeKey(selectedClass, selectedTerm)]: amount,
        }));
        setFeeSaved(`${selectedClass} ${selectedTerm} fee saved in this demo.`);
    };

    const recordPayment = (e) => {
        e.preventDefault();
        setPaymentMessage("");

        if (!selectedStudent) {
            setPaymentMessage("Select a student first.");
            return;
        }

        const amount = Number(paymentForm.amount);
        if (!Number.isFinite(amount) || amount <= 0) {
            setPaymentMessage("Enter a payment amount greater than zero.");
            return;
        }

        const summary = getStudentFeeSummary(
            selectedStudent,
            selectedTerm,
            feeSchedule,
            payments
        );

        if (summary.expected <= 0) {
            setPaymentMessage("Set the fee for this class and term before recording a payment.");
            return;
        }

        if (amount > summary.balance) {
            setPaymentMessage(
                `The amount is greater than the remaining balance of ${formatUGX(summary.balance)}.`
            );
            return;
        }

        if (!paymentForm.date) {
            setPaymentMessage("Choose the date the payment was received.");
            return;
        }

        const newPayment = {
            id: `PAY-${Date.now()}`,
            studentId: selectedStudent.id,
            studentName: selectedStudent.name,
            className: selectedStudent.cls,
            term: selectedTerm,
            amount,
            method: paymentForm.method,
            reference: paymentForm.reference.trim(),
            date: paymentForm.date,
            note: paymentForm.note.trim(),
            status: "Confirmed",
            confirmedBy: ADMIN.name,
            createdAt: new Date().toISOString(),
        };

        // Demo only: a real system must save and confirm this transaction on the backend.
        setPayments((current) => [newPayment, ...current]);
        setPaymentForm({
            amount: "",
            method: "Cash",
            reference: "",
            date: new Date().toISOString().slice(0, 10),
            note: "",
        });
        setPaymentMessage("Payment added to the demo ledger.");
    };

    const yearTermsCount = TERMS.length;

    return (
        <DashboardLayout
            roleLabel="Admin"
            userName={ADMIN.name}
            userMeta={ADMIN.id}
            nav={NAV}
            active={tab}
            onChange={setTab}
            loginPath="/portal/admin"
        >
            {tab === "overview" && (
                <>
                    <div className="dash-grid dash-grid--4">
                        <StatCard label="Students" value={students.length} />
                        <StatCard label="Teachers" value={teachers.length} tone="gold" />
                        <StatCard label="Parents" value={parents.length} tone="green" />
                        <StatCard
                            label="Configured class fees"
                            value={configuredFeeCount}
                            hint={`Fee entries configured across ${yearTermsCount} terms`}
                        />
                    </div>

                    <div className="dash-grid dash-grid--2">
                        <Panel title="Quick actions">
                            <div className="dash-actions">
                                <button className="dash-btn" onClick={() => setTab("students")}>
                                    Add student
                                </button>
                                <button
                                    className="dash-btn dash-btn--ghost"
                                    onClick={() => setTab("fees")}
                                >
                                    Manage fees
                                </button>
                                <button
                                    className="dash-btn dash-btn--ghost"
                                    onClick={() => setTab("news")}
                                >
                                    Post news
                                </button>
                            </div>
                        </Panel>
                        <Panel title="Latest news">
                            <NewsList items={news.slice(0, 2)} />
                        </Panel>
                    </div>
                </>
            )}

            {tab === "students" && (
                <PeopleTab
                    title="Students"
                    rows={students}
                    setRows={setStudents}
                    idPrefix="WSS"
                    columns={[
                        { key: "id", label: "Admission No." },
                        { key: "name", label: "Name" },
                        { key: "cls", label: "Class" },
                        { key: "gender", label: "Gender" },
                    ]}
                    fields={[
                        { key: "name", label: "Full name" },
                        { key: "cls", label: "Class (e.g. S.1)" },
                        { key: "gender", label: "Gender (M/F)" },
                    ]}
                />
            )}

            {tab === "teachers" && (
                <PeopleTab
                    title="Teachers"
                    rows={teachers}
                    setRows={setTeachers}
                    idPrefix="TCH"
                    columns={[
                        { key: "id", label: "Staff ID" },
                        { key: "name", label: "Name" },
                        { key: "subject", label: "Subject" },
                        { key: "phone", label: "Phone" },
                    ]}
                    fields={[
                        { key: "name", label: "Full name" },
                        { key: "subject", label: "Subject" },
                        { key: "phone", label: "Phone" },
                    ]}
                />
            )}

            {tab === "parents" && (
                <PeopleTab
                    title="Parents"
                    rows={parents}
                    setRows={setParents}
                    idPrefix="PAR"
                    columns={[
                        { key: "id", label: "ID" },
                        { key: "name", label: "Name" },
                        { key: "phone", label: "Phone" },
                        { key: "child", label: "Child" },
                    ]}
                    fields={[
                        { key: "name", label: "Full name" },
                        { key: "phone", label: "Phone" },
                        { key: "child", label: "Child's name" },
                    ]}
                />
            )}

            {tab === "fees" && (
                <div className="dash-fees">
                    <Panel title="1. Set fees for a class">
                        <p className="dash-note dash-fees__intro">
                            Choose a class and term, then enter the amount every student in
                            that class is expected to pay. These are demo values until saved
                            to your backend.
                        </p>

                        <form className="dash-form dash-fees__setup" onSubmit={saveClassFee}>
                            <label>
                                <span>Class</span>
                                <select
                                    className="dash-select dash-select--full"
                                    value={selectedClass}
                                    onChange={(e) => {
                                        setSelectedClass(e.target.value);
                                        setSelectedStudentId("");
                                        setFeeSaved("");
                                        setPaymentMessage("");
                                    }}
                                    required
                                >
                                    <option value="">Choose class</option>
                                    {classes.map((className) => (
                                        <option key={className} value={className}>
                                            {className}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                <span>Term</span>
                                <select
                                    className="dash-select dash-select--full"
                                    value={selectedTerm}
                                    onChange={(e) => {
                                        setSelectedTerm(e.target.value);
                                        setFeeSaved("");
                                        setPaymentMessage("");
                                    }}
                                >
                                    {TERMS.map((term) => (
                                        <option key={term} value={term}>
                                            {term}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                <span>Expected fee (UGX)</span>
                                <input
                                    className="dash-input"
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={feeSchedule[makeFeeKey(selectedClass, selectedTerm)] ?? ""}
                                    onChange={(e) => {
                                        setFeeSchedule((current) => ({
                                            ...current,
                                            [makeFeeKey(selectedClass, selectedTerm)]: e.target.value,
                                        }));
                                        setFeeSaved("");
                                    }}
                                    placeholder="Enter the fee amount"
                                    required
                                />
                            </label>

                            <div className="dash-actions">
                                <button type="submit" className="dash-btn" disabled={!selectedClass}>
                                    Save class fee
                                </button>
                                {feeSaved && (
                                    <span className="dash-saved" role="status">
                                        {feeSaved}
                                    </span>
                                )}
                            </div>
                        </form>
                    </Panel>

                    <Panel title="2. Student fee accounts">
                        <div className="dash-fees__toolbar">
                            <label>
                                <span>Search student in {selectedClass || "selected class"}</span>
                                <input
                                    className="dash-input"
                                    value={studentSearch}
                                    onChange={(e) => setStudentSearch(e.target.value)}
                                    placeholder="Name or admission number"
                                />
                            </label>
                            <label>
                                <span>Select student</span>
                                <select
                                    className="dash-select dash-select--full"
                                    value={selectedStudentId}
                                    onChange={(e) => {
                                        setSelectedStudentId(e.target.value);
                                        setPaymentMessage("");
                                    }}
                                >
                                    <option value="">Choose a student</option>
                                    {filteredStudents.map((student) => (
                                        <option key={student.id} value={student.id}>
                                            {student.name} — {student.id}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>

                        {selectedStudent && selectedSummary ? (
                            <>
                                <div className="dash-fees__student">
                                    <div>
                                        <span className="dash-fees__eyebrow">Student</span>
                                        <strong>{selectedStudent.name}</strong>
                                        <small>
                                            {selectedStudent.id} · {selectedStudent.cls}
                                        </small>
                                    </div>
                                    <div className="dash-fees__student-status">
                                        <span
                                            className={`dash-badge ${
                                                selectedSummary.status === "Paid"
                                                    ? "dash-badge--good"
                                                    : selectedSummary.status === "Partially paid"
                                                        ? "dash-badge--warn"
                                                        : "dash-badge--bad"
                                            }`}
                                        >
                                            {selectedSummary.status}
                                        </span>
                                        <small>{selectedTerm}</small>
                                    </div>
                                </div>

                                <div className="dash-fees__summary">
                                    <div>
                                        <span>Expected</span>
                                        <strong>{formatUGX(selectedSummary.expected)}</strong>
                                    </div>
                                    <div>
                                        <span>Paid</span>
                                        <strong>{formatUGX(selectedSummary.paid)}</strong>
                                    </div>
                                    <div>
                                        <span>Balance</span>
                                        <strong>{formatUGX(selectedSummary.balance)}</strong>
                                    </div>
                                </div>

                                <form className="dash-form dash-fees__payment" onSubmit={recordPayment}>
                                    <h3>Record a received payment</h3>
                                    <p className="dash-note">
                                        Only record money the school has actually received and checked.
                                    </p>

                                    <div className="dash-form__row">
                                        <label>
                                            <span>Amount received (UGX)</span>
                                            <input
                                                className="dash-input"
                                                type="number"
                                                min="1"
                                                max={selectedSummary.balance}
                                                step="1"
                                                value={paymentForm.amount}
                                                onChange={(e) =>
                                                    setPaymentForm((current) => ({
                                                        ...current,
                                                        amount: e.target.value,
                                                    }))
                                                }
                                                placeholder="Enter amount"
                                                required
                                            />
                                        </label>
                                        <label>
                                            <span>Payment method</span>
                                            <select
                                                className="dash-select dash-select--full"
                                                value={paymentForm.method}
                                                onChange={(e) =>
                                                    setPaymentForm((current) => ({
                                                        ...current,
                                                        method: e.target.value,
                                                    }))
                                                }
                                            >
                                                <option>Cash</option>
                                                <option>Bank</option>
                                                <option>Mobile Money</option>
                                            </select>
                                        </label>
                                    </div>

                                    <div className="dash-form__row">
                                        <label>
                                            <span>Date received</span>
                                            <input
                                                className="dash-input"
                                                type="date"
                                                value={paymentForm.date}
                                                onChange={(e) =>
                                                    setPaymentForm((current) => ({
                                                        ...current,
                                                        date: e.target.value,
                                                    }))
                                                }
                                                required
                                            />
                                        </label>
                                        <label>
                                            <span>Transaction/reference number (optional)</span>
                                            <input
                                                className="dash-input"
                                                value={paymentForm.reference}
                                                onChange={(e) =>
                                                    setPaymentForm((current) => ({
                                                        ...current,
                                                        reference: e.target.value,
                                                    }))
                                                }
                                                placeholder="Bank or mobile money reference"
                                            />
                                        </label>
                                    </div>

                                    <label>
                                        <span>Note (optional)</span>
                                        <input
                                            className="dash-input"
                                            value={paymentForm.note}
                                            onChange={(e) =>
                                                setPaymentForm((current) => ({
                                                    ...current,
                                                    note: e.target.value,
                                                }))
                                            }
                                            placeholder="Additional payment details"
                                        />
                                    </label>

                                    <div className="dash-actions">
                                        <button
                                            type="submit"
                                            className="dash-btn"
                                            disabled={
                                                selectedSummary.balance <= 0 ||
                                                selectedSummary.expected <= 0
                                            }
                                        >
                                            Confirm received payment
                                        </button>
                                        {paymentMessage && (
                                            <span className="dash-form-message" role="status">
                                                {paymentMessage}
                                            </span>
                                        )}
                                    </div>
                                </form>
                            </>
                        ) : (
                            <p className="dash-empty">
                                {selectedClass
                                    ? "Choose a student to view their fee account."
                                    : "Add students and assign them to classes before managing fees."}
                            </p>
                        )}
                    </Panel>

                    <Panel title="3. Payment history">
                        <div className="dash-table-wrap">
                            <table className="dash-table">
                                <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Student</th>
                                    <th>Class</th>
                                    <th>Term</th>
                                    <th>Method</th>
                                    <th>Reference</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                                </thead>
                                <tbody>
                                {payments.map((payment) => (
                                    <tr key={payment.id}>
                                        <td>{payment.date}</td>
                                        <td>
                                            {payment.studentName}
                                            <span className="dash-sub">{payment.studentId}</span>
                                        </td>
                                        <td>{payment.className}</td>
                                        <td>{payment.term}</td>
                                        <td>{payment.method}</td>
                                        <td>{payment.reference || "—"}</td>
                                        <td>{formatUGX(payment.amount)}</td>
                                        <td>
                                                <span className="dash-badge dash-badge--good">
                                                    {payment.status}
                                                </span>
                                        </td>
                                    </tr>
                                ))}
                                {payments.length === 0 && (
                                    <tr>
                                        <td colSpan="8" className="dash-empty">
                                            No payments have been recorded in this demo.
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>

                    </Panel>
                </div>
            )}

            {tab === "news" && (
                <div className="dash-grid dash-grid--2">
                    <Panel title="Post news or notice">
                        <form className="dash-form" onSubmit={addNews}>
                            <label>
                                <span>Type</span>
                                <select
                                    className="dash-select"
                                    value={form.tag}
                                    onChange={(e) =>
                                        setForm({ ...form, tag: e.target.value })
                                    }
                                >
                                    <option>Notice</option>
                                    <option>Event</option>
                                    <option>Academics</option>
                                </select>
                            </label>
                            <label>
                                <span>Title</span>
                                <input
                                    className="dash-input"
                                    value={form.title}
                                    onChange={(e) =>
                                        setForm({ ...form, title: e.target.value })
                                    }
                                    required
                                />
                            </label>
                            <label>
                                <span>Message</span>
                                <textarea
                                    className="dash-input"
                                    rows="5"
                                    value={form.body}
                                    onChange={(e) =>
                                        setForm({ ...form, body: e.target.value })
                                    }
                                    required
                                />
                            </label>
                            <button type="submit" className="dash-btn">
                                Publish
                            </button>
                        </form>
                    </Panel>

                    <Panel title="Published">
                        <NewsList
                            items={news}
                            onDelete={(id) =>
                                setNews((items) => items.filter((item) => item.id !== id))
                            }
                        />
                    </Panel>
                </div>
            )}
        </DashboardLayout>
    );
}

/* Reusable list with search, add and remove (students, teachers and parents). */
function PeopleTab({ title, rows, setRows, columns, fields, idPrefix }) {
    const [query, setQuery] = useState("");
    const [adding, setAdding] = useState(false);
    const empty = Object.fromEntries(fields.map((field) => [field.key, ""]));
    const [form, setForm] = useState(empty);

    const shown = rows.filter((row) =>
        Object.values(row).join(" ").toLowerCase().includes(query.toLowerCase())
    );

    const add = (e) => {
        e.preventDefault();
        if (!form[fields[0].key]?.trim()) return;

        const id = `${idPrefix}-${String(rows.length + 1).padStart(3, "0")}`;
        setRows((current) => [...current, { id, ...form }]);
        setForm(empty);
        setAdding(false);
    };

    return (
        <Panel
            title={`${title} (${rows.length})`}
            action={
                <button
                    type="button"
                    className="dash-btn dash-btn--sm"
                    onClick={() => setAdding((current) => !current)}
                >
                    {adding ? "Cancel" : `Add ${title.slice(0, -1).toLowerCase()}`}
                </button>
            }
        >
            {adding && (
                <form className="dash-inline-form" onSubmit={add}>
                    {fields.map((field) => (
                        <input
                            key={field.key}
                            className="dash-input"
                            placeholder={field.label}
                            value={form[field.key]}
                            onChange={(e) =>
                                setForm((current) => ({
                                    ...current,
                                    [field.key]: e.target.value,
                                }))
                            }
                            required={field === fields[0]}
                        />
                    ))}
                    <button type="submit" className="dash-btn dash-btn--sm">
                        Save
                    </button>
                </form>
            )}

            <input
                className="dash-input dash-search"
                placeholder={`Search ${title.toLowerCase()}...`}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <div className="dash-table-wrap">
                <table className="dash-table">
                    <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key}>{column.label}</th>
                        ))}
                        <th> </th>
                    </tr>
                    </thead>
                    <tbody>
                    {shown.map((row) => (
                        <tr key={row.id}>
                            {columns.map((column) => (
                                <td key={column.key}>{row[column.key]}</td>
                            ))}
                            <td>
                                <button
                                    type="button"
                                    className="dash-link dash-link--danger"
                                    onClick={() =>
                                        setRows((current) =>
                                            current.filter((item) => item.id !== row.id)
                                        )
                                    }
                                >
                                    Remove
                                </button>
                            </td>
                        </tr>
                    ))}
                    {shown.length === 0 && (
                        <tr>
                            <td colSpan={columns.length + 1} className="dash-empty">
                                No results.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </Panel>
    );
}
