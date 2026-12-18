import PortalLogin from "./PortalLogin";

export default function StudentLogin() {
    return (
        <PortalLogin
            role="student"
            tag="Student Portal"
            title="Student login to"
            text="Check your results, notes and school announcements. Learn. Lead. Excel."
            features={[
                "View your results and report cards",
                "Read school news and notices",
            ]}
            idLabel="Student Number"
            idPlaceholder="e.g. WSS-2027-001"
            idAutoComplete="username"
        />
    );
}