
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';

export default function App() {
    return (
        <Router>
            <Navbar
                schoolName="Wakiso S.S.S"
                tagline="To Succeed & Excel"
            />

            <Routes>
                <Route path="/" element={<Home />} />
            </Routes>

            <Footer />
        </Router>
    );
}
