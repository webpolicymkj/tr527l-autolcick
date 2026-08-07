import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

import logoImg from './assets/logo.png';


import bannerApp from './assets/app/bannerApp.png';


import PolicyPage from './PolicyPage';

function Header() {
  const location = useLocation();
  const isPolicyPage = location.pathname === '/policy';

  return (
      <header className="header">
          <div className="container header-container">
            <div className="header-left">
              <div className="logo-wrapper">
                <img src={logoImg} alt="Automatic Clicker: Auto Tap Tap" className="logo-img" />
                <span className="studio-name">Automatic Clicker: Auto Tap Tap</span>
              </div>
            </div>

            {!isPolicyPage && (
              <nav className="nav">
                <Link to="/" className="nav-link">HOME</Link>
                <Link to="/policy" className="nav-link">POLICY</Link>
              </nav>
            )}
          </div>
        </header>
  );
}

function HomePage() {
  return (
    <>
      <section id="about" className="section about">
        <div className="container about-row">
          <div className="about-text-container">
            <h2 className="highlight-title">Automatic Clicker: Auto Tap Tap</h2>
            <p className="about-text">Automatic Clicker: Auto Tap Tap is a simple, reliable, and easy-to-use automatic tapping tool. It repeats taps and swipes for you — set a single point, build a multi-point sequence, adjust the interval and repeat count, then start or stop from a floating control that stays on top of any app. Everything runs on your own device with no account required, so repetitive tapping in games, forms, and daily tasks is handled for you while you stay in control.
            </p>
          </div>
          <div className="about-img-container">
            <img src={bannerApp} alt="Automatic Clicker: Auto Tap Tap" className="about-img" />
          </div>
        </div>
      </section>

    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/policy" element={<PolicyPage />} />
        </Routes>
        <footer className="footer">
          <div className="container text-center">
            <p>&copy; {new Date().getFullYear()} Automatic Clicker: Auto Tap Tap. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
