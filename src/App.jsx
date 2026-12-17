import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import ApplyPage from './pages/ApplyPage';
import Footer from './components/Footer';

// Scrolls to the top on a new page, or to the section named in the link (e.g. /#story)
function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const el = document.getElementById(hash.slice(1));
            if (el) {
                el.scrollIntoView();
                return;
            }
        }
        window.scrollTo(0, 0);
    }, [pathname, hash]);

    return null;
}

export default function App() {
    return (
        <Router>
            <ScrollToTop />

            <Navbar
                schoolName="Wakiso S.S.S"
                tagline="To Succeed & Excel"
            />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/apply" element={<ApplyPage />} />
            </Routes>

            <Footer />
        </Router>
    );
}