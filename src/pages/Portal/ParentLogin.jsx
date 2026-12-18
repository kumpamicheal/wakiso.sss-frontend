import PortalLogin from "./PortalLogin";

export default function ParentLogin() {
    return (
        <PortalLogin
            role="parent"
            tag="Parent Portal"
            title="Parent login to"
            text="Follow your child's progress, know what to pay each term, and stay in touch with the school at any time."
            features={[
                "Track your child's performance",
                "Know the amount to pay each term",
                "Receive school announcements",
            ]}
            idLabel="Phone Number or Email"
            idPlaceholder="e.g. 0700 000 000"
            idAutoComplete="username"
        />
    );
}