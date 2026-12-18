import React from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
    useLocation,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import ApplyPage from './pages/ApplyPage';

import PortalLogin from './pages/Portal/PortalLogin';
import AdminLogin from './pages/Portal/AdminLogin';
import ParentLogin from './pages/Portal/ParentLogin';
import StudentLogin from './pages/Portal/StudentLogin';
import TeacherLogin from './pages/Portal/TeacherLogin';

import AdminDashboard from './pages/Dashboard/AdminDashboard';
import ParentDashboard from './pages/Dashboard/ParentDashboard';
import StudentDashboard from './pages/Dashboard/StudentDashboard';
import TeacherDashboard from './pages/Dashboard/TeacherDashboard';

function AppRoutes() {
    const { pathname } = useLocation();

    // Dashboards are full-screen, so hide the website navbar and footer there
    const isDashboard = pathname.startsWith('/dashboard');

    return (
        <>
            {!isDashboard && (
                <Navbar
                    schoolName="Wakiso S.S.S"
                    tagline="To Succeed & Excel"
                />
            )}

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/apply" element={<ApplyPage />} />

                {/* Portal logins (the Portal dropdown links to these) */}
                <Route path="/portal" element={<PortalLogin />} />
                <Route path="/portal/student" element={<StudentLogin />} />
                <Route path="/portal/parent" element={<ParentLogin />} />
                <Route path="/portal/teacher" element={<TeacherLogin />} />
                <Route path="/portal/admin" element={<AdminLogin />} />

                {/* Dashboards */}
                <Route path="/dashboard/admin" element={<AdminDashboard />} />
                <Route path="/dashboard/parent" element={<ParentDashboard />} />
                <Route path="/dashboard/student" element={<StudentDashboard />} />
                <Route path="/dashboard/teacher" element={<TeacherDashboard />} />

                {/* Anything unknown goes home */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            {!isDashboard && <Footer />}
        </>
    );
}

export default function App() {
    return (
        <Router>
            <AppRoutes />
        </Router>
    );
}