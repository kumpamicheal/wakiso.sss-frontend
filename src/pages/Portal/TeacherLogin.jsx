import PortalLogin from "./PortalLogin";

export default function TeacherLogin() {
    return (
        <PortalLogin
            role="teacher"
            tag="Teacher Portal"
            title="Teacher login to"
            text="Manage your classes, record marks and stay connected with students and parents, all in one place."
            features={[
                "Enter and update student marks",
                "Post notes and announcements",
            ]}
            idLabel="Teacher Email"
            idPlaceholder="e.g. name@email.com"
            idAutoComplete="username"
            showHelp={false}
        />
    );
}