import { useState } from "react";
import DashboardLayout, { Panel, StatCard, Badge, NewsList } from "./DashboardLayout";
import { STUDENTS, NEWS, gradeOf, gradeTone } from "./dashData";

const NAV = [
    { key: "overview", label: "Overview", icon: "home" },
    { key: "marks", label: "Enter Marks", icon: "marks" },
    { key: "notes", label: "Learning Materials", icon: "news" },
];

// Demo teacher setup. Replace these values with the authenticated teacher's
// assigned classes and subjects from your backend.
const TEACHER = {
    name: "Mr. Lubega John",
    id: "TCH-0101",
    subject: "Mathematics",
};

const ASSIGNED_CLASSES = ["S.1", "S.2", "S.3", "S.4"];
const ASSIGNED_SUBJECTS = [TEACHER.subject];
const ALLOWED_FILE_TYPES = ".pdf,.doc,.docx,.ppt,.pptx";

const today = () =>
    new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });

export default function TeacherDashboard() {
    const [tab, setTab] = useState("overview");

    // Marks
    const [cls, setCls] = useState(ASSIGNED_CLASSES[0] || "");
    const [marks, setMarks] = useState({});
    const [saved, setSaved] = useState("");
    const roster = STUDENTS.filter((student) => student.cls === cls);

    const setMark = (id, field, max, value) => {
        const number = value === "" ? "" : Math.min(max, Math.max(0, Number(value)));
        setMarks((current) => ({
            ...current,
            [id]: { ...current[id], [field]: number },
        }));
        setSaved("");
    };

    const saveMarks = () => {
        // TODO: Send marks to your backend.
        console.log("Save marks", {
            class: cls,
            subject: TEACHER.subject,
            marks,
        });
        setSaved("Marks saved in this demo.");
    };

    // Learning materials and announcements
    const [posts, setPosts] = useState(
        NEWS.slice(0, 1).map((item) => ({
            ...item,
            tag: "Announcement",
            className: ASSIGNED_CLASSES[0] || "S.1",
            subject: TEACHER.subject,
            fileName: "",
            fileUrl: "",
        }))
    );

    const [postForm, setPostForm] = useState({
        tag: "Learning Notes",
        className: ASSIGNED_CLASSES[0] || "",
        subject: ASSIGNED_SUBJECTS[0] || "",
        title: "",
        body: "",
        file: null,
    });

    const [postMessage, setPostMessage] = useState("");

    const updatePostForm = (field, value) => {
        setPostForm((current) => ({ ...current, [field]: value }));
        setPostMessage("");
    };

    const addPost = (event) => {
        event.preventDefault();

        if (!postForm.className || !postForm.subject || !postForm.title.trim()) {
            setPostMessage("Please complete the class, subject and title.");
            return;
        }

        if (postForm.tag === "Learning Notes" && !postForm.file) {
            setPostMessage("Please choose a document to upload as learning notes.");
            return;
        }

        const fileUrl = postForm.file
            ? URL.createObjectURL(postForm.file)
            : "";

        const newPost = {
            id: Date.now(),
            date: today(),
            tag: postForm.tag,
            className: postForm.className,
            subject: postForm.subject,
            title: postForm.title.trim(),
            body: postForm.body.trim(),
            fileName: postForm.file?.name || "",
            fileUrl,
        };

        // Demo only: this stores the post in React state.
        // Connect this handler to your backend/cloud storage for permanent
        // uploads that students can access after logging in.
        setPosts((current) => [newPost, ...current]);
        setPostForm((current) => ({
            ...current,
            title: "",
            body: "",
            file: null,
        }));

        const fileInput = document.getElementById("teacher-material-file");
        if (fileInput) fileInput.value = "";

        setPostMessage("Post added to this dashboard preview.");
    };

    const deletePost = (postId) => {
        setPosts((current) => {
            const postToDelete = current.find((post) => post.id === postId);
            if (postToDelete?.fileUrl) URL.revokeObjectURL(postToDelete.fileUrl);
            return current.filter((post) => post.id !== postId);
        });
    };

    const visiblePosts = posts.filter(
        (post) =>
            ASSIGNED_CLASSES.includes(post.className) &&
            ASSIGNED_SUBJECTS.includes(post.subject)
    );

    return (
        <DashboardLayout
            roleLabel="Teacher"
            userName={TEACHER.name}
            userMeta={`${TEACHER.subject} · ${TEACHER.id}`}
            nav={NAV}
            active={tab}
            onChange={setTab}
            loginPath="/portal/teacher"
        >
            {tab === "overview" && (
                <>
                    <div className="dash-grid dash-grid--4">
                        <StatCard label="Main subject" value={TEACHER.subject} />
                        <StatCard
                            label="Assigned classes"
                            value={ASSIGNED_CLASSES.length}
                            hint={ASSIGNED_CLASSES.join(", ")}
                            tone="gold"
                        />
                        <StatCard
                            label="Students"
                            value={STUDENTS.filter((student) =>
                                ASSIGNED_CLASSES.includes(student.cls)
                            ).length}
                            hint="In your assigned classes"
                        />
                        <StatCard
                            label="Published posts"
                            value={visiblePosts.length}
                            hint="Learning materials and notices"
                            tone="green"
                        />
                    </div>

                    <div className="dash-grid dash-grid--2">
                        <Panel title="Quick actions">
                            <div className="dash-actions">
                                <button className="dash-btn" onClick={() => setTab("marks")}>
                                    Enter marks
                                </button>
                                <button
                                    className="dash-btn dash-btn--ghost"
                                    onClick={() => setTab("notes")}
                                >
                                    Upload learning materials
                                </button>
                            </div>
                        </Panel>

                        <Panel title="Recent learning materials and notices">
                            {visiblePosts.length ? (
                                <ul className="dash-news">
                                    {visiblePosts.slice(0, 3).map((post) => (
                                        <li key={post.id}>
                                            <div className="dash-news__meta">
                                                <span>{post.date}</span>
                                                <span>{post.tag}</span>
                                            </div>
                                            <h3>{post.title}</h3>
                                            <p>
                                                {post.className} · {post.subject}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="dash-empty">You have not published anything yet.</p>
                            )}
                        </Panel>
                    </div>
                </>
            )}

            {tab === "marks" && (
                <Panel
                    title={`${TEACHER.subject}: enter marks`}
                    action={
                        <select
                            className="dash-select"
                            value={cls}
                            onChange={(event) => {
                                setCls(event.target.value);
                                setSaved("");
                            }}
                            aria-label="Choose assigned class"
                        >
                            {ASSIGNED_CLASSES.map((className) => (
                                <option key={className} value={className}>
                                    {className}
                                </option>
                            ))}
                        </select>
                    }
                >
                    {roster.length === 0 ? (
                        <p className="dash-empty">No students in this class yet.</p>
                    ) : (
                        <div className="dash-table-wrap">
                            <table className="dash-table">
                                <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>CA /40</th>
                                    <th>Exam /60</th>
                                    <th>Total</th>
                                    <th>Grade</th>
                                </tr>
                                </thead>
                                <tbody>
                                {roster.map((student) => {
                                    const studentMarks = marks[student.id] || {};
                                    const hasMarks =
                                        (studentMarks.ca !== undefined && studentMarks.ca !== "") ||
                                        (studentMarks.exam !== undefined && studentMarks.exam !== "");
                                    const total =
                                        (Number(studentMarks.ca) || 0) +
                                        (Number(studentMarks.exam) || 0);
                                    const grade = gradeOf(total);

                                    return (
                                        <tr key={student.id}>
                                            <td>
                                                {student.name}
                                                <small className="dash-sub">{student.id}</small>
                                            </td>
                                            <td>
                                                <input
                                                    className="dash-input dash-input--num"
                                                    type="number"
                                                    min="0"
                                                    max="40"
                                                    value={studentMarks.ca ?? ""}
                                                    onChange={(event) =>
                                                        setMark(
                                                            student.id,
                                                            "ca",
                                                            40,
                                                            event.target.value
                                                        )
                                                    }
                                                    aria-label={`${student.name} CA mark`}
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    className="dash-input dash-input--num"
                                                    type="number"
                                                    min="0"
                                                    max="60"
                                                    value={studentMarks.exam ?? ""}
                                                    onChange={(event) =>
                                                        setMark(
                                                            student.id,
                                                            "exam",
                                                            60,
                                                            event.target.value
                                                        )
                                                    }
                                                    aria-label={`${student.name} exam mark`}
                                                />
                                            </td>
                                            <td>{hasMarks ? <strong>{total}</strong> : "-"}</td>
                                            <td>
                                                {hasMarks ? (
                                                    <Badge tone={gradeTone(grade)}>{grade}</Badge>
                                                ) : (
                                                    "-"
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <div className="dash-actions">
                        <button
                            className="dash-btn"
                            onClick={saveMarks}
                            disabled={!roster.length}
                        >
                            Save marks
                        </button>
                        {saved && <span className="dash-saved" role="status">{saved}</span>}
                    </div>
                </Panel>
            )}

            {tab === "notes" && (
                <div className="dash-materials">
                    <Panel title="Share learning materials with your class">
                        <p className="dash-note dash-materials__intro">
                            Choose one of your assigned classes and subjects. Upload notes as a
                            document, or publish an announcement for students.
                        </p>

                        <form className="dash-form" onSubmit={addPost}>
                            <label>
                                <span>What would you like to publish?</span>
                                <select
                                    className="dash-select dash-select--full"
                                    value={postForm.tag}
                                    onChange={(event) => updatePostForm("tag", event.target.value)}
                                >
                                    <option>Learning Notes</option>
                                    <option>Announcement</option>
                                    <option>Assignment</option>
                                </select>
                            </label>

                            <div className="dash-form__row">
                                <label>
                                    <span>Class</span>
                                    <select
                                        className="dash-select dash-select--full"
                                        value={postForm.className}
                                        onChange={(event) =>
                                            updatePostForm("className", event.target.value)
                                        }
                                    >
                                        {ASSIGNED_CLASSES.map((className) => (
                                            <option key={className} value={className}>
                                                {className}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <label>
                                    <span>Subject</span>
                                    <select
                                        className="dash-select dash-select--full"
                                        value={postForm.subject}
                                        onChange={(event) =>
                                            updatePostForm("subject", event.target.value)
                                        }
                                    >
                                        {ASSIGNED_SUBJECTS.map((subject) => (
                                            <option key={subject} value={subject}>
                                                {subject}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <label>
                                <span>Title</span>
                                <input
                                    className="dash-input"
                                    value={postForm.title}
                                    onChange={(event) =>
                                        updatePostForm("title", event.target.value)
                                    }
                                    placeholder={
                                        postForm.tag === "Announcement"
                                            ? "e.g. Mathematics lesson time change"
                                            : postForm.tag === "Assignment"
                                                ? "e.g. Algebra exercise"
                                                : "e.g. Algebra revision notes"
                                    }
                                    required
                                />
                            </label>

                            <label>
                                <span>
                                    {postForm.tag === "Announcement"
                                        ? "Announcement details"
                                        : postForm.tag === "Assignment"
                                            ? "Instructions for students"
                                            : "Short description (optional)"}
                                </span>
                                <textarea
                                    className="dash-input"
                                    rows="4"
                                    value={postForm.body}
                                    onChange={(event) =>
                                        updatePostForm("body", event.target.value)
                                    }
                                    placeholder="Write a short message for your students..."
                                    required={postForm.tag !== "Learning Notes"}
                                />
                            </label>

                            {postForm.tag === "Learning Notes" && (
                                <div className="dash-upload">
                                    <label htmlFor="teacher-material-file">
                                        <span className="dash-upload__icon">↑</span>
                                        <strong>Choose learning notes</strong>
                                        <small>PDF, Word or PowerPoint documents</small>
                                    </label>
                                    <input
                                        id="teacher-material-file"
                                        type="file"
                                        accept={ALLOWED_FILE_TYPES}
                                        onChange={(event) =>
                                            updatePostForm(
                                                "file",
                                                event.target.files?.[0] || null
                                            )
                                        }
                                    />
                                    {postForm.file && (
                                        <p className="dash-upload__selected">
                                            Selected: {postForm.file.name}
                                        </p>
                                    )}
                                </div>
                            )}

                            {postForm.tag === "Assignment" && (
                                <div className="dash-upload dash-upload--optional">
                                    <label htmlFor="teacher-material-file">
                                        <span className="dash-upload__icon">↑</span>
                                        <strong>Attach assignment document (optional)</strong>
                                        <small>PDF, Word or PowerPoint</small>
                                    </label>
                                    <input
                                        id="teacher-material-file"
                                        type="file"
                                        accept={ALLOWED_FILE_TYPES}
                                        onChange={(event) =>
                                            updatePostForm(
                                                "file",
                                                event.target.files?.[0] || null
                                            )
                                        }
                                    />
                                    {postForm.file && (
                                        <p className="dash-upload__selected">
                                            Selected: {postForm.file.name}
                                        </p>
                                    )}
                                </div>
                            )}

                            {postMessage && (
                                <p className="dash-form-message" role="status">
                                    {postMessage}
                                </p>
                            )}

                            <button type="submit" className="dash-btn">
                                Publish to {postForm.className || "class"}
                            </button>
                        </form>
                    </Panel>

                    <Panel title="Your published materials">
                        {visiblePosts.length === 0 ? (
                            <p className="dash-empty">
                                Nothing published yet. Your materials will appear here.
                            </p>
                        ) : (
                            <div className="dash-material-list">
                                {visiblePosts.map((post) => (
                                    <article className="dash-material-card" key={post.id}>
                                        <div className="dash-material-card__top">
                                            <Badge tone={post.tag === "Announcement" ? "warn" : "blue"}>
                                                {post.tag}
                                            </Badge>
                                            <span>{post.date}</span>
                                        </div>
                                        <h3>{post.title}</h3>
                                        <p className="dash-material-card__class">
                                            {post.className} · {post.subject}
                                        </p>
                                        {post.body && <p className="dash-material-card__body">{post.body}</p>}
                                        {post.fileName && (
                                            <a
                                                className="dash-material-download"
                                                href={post.fileUrl}
                                                download={post.fileName}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Download {post.fileName}
                                            </a>
                                        )}
                                        <button
                                            type="button"
                                            className="dash-link dash-link--danger"
                                            onClick={() => deletePost(post.id)}
                                        >
                                            Delete post
                                        </button>
                                    </article>
                                ))}
                            </div>
                        )}
                    </Panel>
                </div>
            )}
        </DashboardLayout>
    );
}
