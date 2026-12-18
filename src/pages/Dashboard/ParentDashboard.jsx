import { useState } from "react";
import DashboardLayout, { Panel, StatCard, Badge, ResultsTable, NewsList } from "./DashboardLayout";
import { RESULTS, NEWS, FEES, formatUGX, gradeOf } from "./dashData";

const NAV = [
    { key: "overview", label: "Overview", icon: "home" },
    { key: "performance", label: "Performance", icon: "results" },
    { key: "fees", label: "Fees per Term", icon: "fees" },
    { key: "news", label: "Announcements", icon: "news" },
];

// Demo data. Replace with the logged-in parent and their child from your backend.
const PARENT = { name: "Mrs. Namukasa Betty", phone: "0701 000 111" };
const CHILD = { name: "Namukasa Grace", cls: "Senior 3" };

export default function ParentDashboard() {
    const [tab, setTab] = useState("overview");

    const totals = RESULTS.map((r) => r.ca + r.exam);
    const average = Math.round(totals.reduce((a, b) => a + b, 0) / totals.length);
    const outstanding = FEES.reduce((sum, f) => sum + (f.amount - f.paid), 0);

    return (
        <DashboardLayout
            roleLabel="Parent"
            userName={PARENT.name}
            userMeta={`Parent of ${CHILD.name}`}
            nav={NAV}
            active={tab}
            onChange={setTab}
            loginPath="/portal/parent"
        >
            {tab === "overview" && (
                <>
                    <div className="dash-grid dash-grid--4">
                        <StatCard label="Child" value={CHILD.name.split(" ")[0]} hint={CHILD.cls} />
                        <StatCard label="Average" value={`${average}%`} hint={`Grade ${gradeOf(average)}`} tone="gold" />
                        <StatCard label="Fees per term" value={formatUGX(FEES[0].amount)} hint="Term 1 amount" />
                        <StatCard
                            label="Outstanding balance"
                            value={formatUGX(outstanding)}
                            hint="All terms"
                            tone={outstanding > 0 ? "red" : "green"}
                        />
                    </div>

                    <div className="dash-grid dash-grid--2">
                        <Panel title="Amount to pay each term">
                            <FeesTable />
                        </Panel>
                        <Panel title="Announcements">
                            <NewsList items={NEWS.slice(0, 2)} />
                        </Panel>
                    </div>
                </>
            )}

            {tab === "performance" && (
                <Panel title={`${CHILD.name}: Term 3, 2026`}>
                    <ResultsTable rows={RESULTS} />
                </Panel>
            )}

            {tab === "fees" && (
                <Panel title="Amount to pay each term">
                    <FeesTable />
                    <p className="dash-note">
                        Pay at the school bursar's office or through the school's official payment
                        channels, and keep your receipt.
                    </p>
                </Panel>
            )}

            {tab === "news" && (
                <Panel title="Announcements">
                    <NewsList items={NEWS} />
                </Panel>
            )}
        </DashboardLayout>
    );
}

function FeesTable() {
    return (
        <div className="dash-table-wrap">
            <table className="dash-table">
                <thead>
                <tr>
                    <th>Term</th>
                    <th>Amount</th>
                    <th>Paid</th>
                    <th>Balance</th>
                    <th>Status</th>
                </tr>
                </thead>
                <tbody>
                {FEES.map((f) => {
                    const balance = f.amount - f.paid;
                    return (
                        <tr key={f.term}>
                            <td>{f.term}</td>
                            <td><strong>{formatUGX(f.amount)}</strong></td>
                            <td>{formatUGX(f.paid)}</td>
                            <td>{formatUGX(balance)}</td>
                            <td>
                                <Badge tone={balance === 0 ? "good" : f.paid > 0 ? "warn" : "bad"}>
                                    {balance === 0 ? "Cleared" : f.paid > 0 ? "Partial" : "Unpaid"}
                                </Badge>
                            </td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
}