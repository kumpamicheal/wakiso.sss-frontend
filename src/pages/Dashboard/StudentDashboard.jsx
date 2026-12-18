import { useState } from "react";
import DashboardLayout, { Panel, StatCard, Badge, ResultsTable, NewsList } from "./DashboardLayout";
import { RESULTS, NEWS, gradeOf, gradeTone } from "./dashData";

const NAV = [
    { key: "overview", label: "Overview", icon: "home" },
    { key: "results", label: "My Results", icon: "results" },
    { key: "report", label: "Report Card", icon: "report" },
    { key: "news", label: "News & Notices", icon: "news" },
];

// Demo student. Replace with the logged-in student from your backend.
const STUDENT = { name: "Namukasa Grace", id: "WSS-2027-001", cls: "Senior 3" };

export default function StudentDashboard() {
    const [tab, setTab] = useState("overview");

    const totals = RESULTS.map((r) => r.ca + r.exam);
    const average = Math.round(totals.reduce((a, b) => a + b, 0) / totals.length);
    const grade = gradeOf(average);

    return (
        <DashboardLayout
            roleLabel="Student"
            userName={STUDENT.name}
            userMeta={STUDENT.id}
            nav={NAV}
            active={tab}
            onChange={setTab}
            loginPath="/portal/student"
        >
            {tab === "overview" && (
                <>
                    <div className="dash-grid dash-grid--4">
                        <StatCard label="Class" value={STUDENT.cls} hint="Term 3, 2026" />
                        <StatCard label="Average" value={`${average}%`} hint="All subjects" tone="gold" />
                        <StatCard label="Overall grade" value={grade} hint="Based on average" tone="green" />
                        <StatCard label="Subjects" value={RESULTS.length} hint="This term" />
                    </div>

                    <div className="dash-grid dash-grid--2">
                        <Panel
                            title="Latest results"
                            action={
                                <button className="dash-link" onClick={() => setTab("results")}>
                                    View all
                                </button>
                            }
                        >
                            <ResultsTable rows={RESULTS.slice(0, 4)} />
                        </Panel>

                        <Panel
                            title="School news"
                            action={
                                <button className="dash-link" onClick={() => setTab("news")}>
                                    View all
                                </button>
                            }
                        >
                            <NewsList items={NEWS.slice(0, 2)} />
                        </Panel>
                    </div>
                </>
            )}

            {tab === "results" && (
                <Panel title="Term 3, 2026 results">
                    <ResultsTable rows={RESULTS} />
                </Panel>
            )}

            {tab === "report" && (
                <Panel
                    title="Report card"
                    action={
                        <button className="dash-btn dash-noprint" onClick={() => window.print()}>
                            Print / Save as PDF
                        </button>
                    }
                >
                    <div className="dash-report">
                        <div className="dash-report__head">
                            <div>
                                <h3>WAKISO S.S.S</h3>
                                <p>End of Term 3 Report, 2026</p>
                            </div>
                            <Badge tone={gradeTone(grade)}>Overall {grade}</Badge>
                        </div>

                        <dl className="dash-report__info">
                            <div><dt>Name</dt><dd>{STUDENT.name}</dd></div>
                            <div><dt>Admission No.</dt><dd>{STUDENT.id}</dd></div>
                            <div><dt>Class</dt><dd>{STUDENT.cls}</dd></div>
                            <div><dt>Average</dt><dd>{average}%</dd></div>
                        </dl>

                        <ResultsTable rows={RESULTS} />

                        <div className="dash-report__comment">
                            <strong>Class teacher's comment</strong>
                            <p>A hardworking and disciplined student. Keep it up next term.</p>
                        </div>
                    </div>
                </Panel>
            )}

            {tab === "news" && (
                <Panel title="News & notices">
                    <NewsList items={NEWS} />
                </Panel>
            )}
        </DashboardLayout>
    );
}