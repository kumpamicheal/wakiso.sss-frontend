// Demo data. Replace each of these with real API calls when the backend is ready.

export const formatUGX = (n) => "UGX " + Number(n || 0).toLocaleString("en-UG");

export const gradeOf = (score) =>
    score >= 80 ? "A" : score >= 70 ? "B" : score >= 60 ? "C" : score >= 50 ? "D" : "E";

export const gradeTone = (grade) =>
    grade === "A" || grade === "B" ? "good" : grade === "C" ? "ok" : grade === "D" ? "warn" : "bad";

// ca is out of 40, exam is out of 60
export const RESULTS = [
    { subject: "Mathematics", ca: 32, exam: 51 },
    { subject: "English", ca: 30, exam: 46 },
    { subject: "Physics", ca: 28, exam: 44 },
    { subject: "Chemistry", ca: 31, exam: 49 },
    { subject: "Biology", ca: 34, exam: 52 },
    { subject: "History", ca: 27, exam: 40 },
    { subject: "Geography", ca: 29, exam: 45 },
];

export const NEWS = [
    {
        id: 1,
        tag: "Notice",
        date: "10 Dec 2026",
        title: "Term 1 2027 reporting date",
        body: "All students should report with their requirements on the date announced by the school office.",
    },
    {
        id: 2,
        tag: "Event",
        date: "02 Dec 2026",
        title: "End of year prize giving",
        body: "Congratulations to all award winners. Photos will be shared on our TikTok page.",
    },
    {
        id: 3,
        tag: "Academics",
        date: "25 Nov 2026",
        title: "End of term results released",
        body: "Report cards are now available in the portal under Report Card.",
    },
];

export const FEES = [
    { term: "Term 1 2027", amount: 520000, paid: 520000 },
    { term: "Term 2 2027", amount: 480000, paid: 200000 },
    { term: "Term 3 2027", amount: 480000, paid: 0 },
];

export const STUDENTS = [
    { id: "WSS-2027-001", name: "Namukasa Grace", cls: "S.3", gender: "F" },
    { id: "WSS-2027-002", name: "Ssemakula David", cls: "S.3", gender: "M" },
    { id: "WSS-2027-003", name: "Nakato Sarah", cls: "S.1", gender: "F" },
    { id: "WSS-2027-004", name: "Mugisha Brian", cls: "S.1", gender: "M" },
    { id: "WSS-2027-005", name: "Atim Joan", cls: "S.2", gender: "F" },
    { id: "WSS-2027-006", name: "Kato Moses", cls: "S.2", gender: "M" },
    { id: "WSS-2027-007", name: "Nansubuga Rita", cls: "S.4", gender: "F" },
    { id: "WSS-2027-008", name: "Okello Peter", cls: "S.4", gender: "M" },
];

export const TEACHERS = [
    { id: "TCH-0101", name: "Mr. Lubega John", subject: "Mathematics", phone: "0700 111 222" },
    { id: "TCH-0102", name: "Ms. Nabirye Alice", subject: "English", phone: "0700 333 444" },
    { id: "TCH-0103", name: "Mr. Opio Samuel", subject: "Physics", phone: "0700 555 666" },
];

export const PARENTS = [
    { id: "PAR-001", name: "Mrs. Namukasa Betty", phone: "0701 000 111", child: "Namukasa Grace" },
    { id: "PAR-002", name: "Mr. Ssemakula Paul", phone: "0702 000 222", child: "Ssemakula David" },
];