import PortalLogin from "./PortalLogin";

export default function AdminLogin() {
    return (
        <PortalLogin
            role="admin"
            tag="Admin Portal"
            title="Admin login to"
            text="Manage students, teachers, classes, fees, results and everything that keeps the school running."
            features={[
                "Manage students, teachers and parents",
                "Control classes, results and fees",
                "Post school news and announcements",
            ]}
            idLabel="Admin Email"
            idPlaceholder="e.g. admin@email.com"
            idAutoComplete="username"
            showHelp={false}
        />
    );
}