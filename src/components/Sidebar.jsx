import React from "react";
import "./Sidebar.css";

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <span className="logo-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
                            <path d="M4 7H20M20 7L16 3M20 7L16 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M20 17H4M4 17L8 13M4 17L8 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                    <span className="logo-text">Etran</span>
                </div>
                <button className="btn-get-started">Get Started</button>
            </div>


            <div className="sidebar-hero">
                <h1 className="sidebar-title">Money Transfers Made Simple</h1>
                <p className="sidebar-subtitle">
                    No personal credit checks or founder guarantee.
                </p>
            </div>

            <div className="offerings-section">
                <h2 className="offerings-title">Our offerings</h2>
                <div className="offerings-grid">
                    <div className="offering-card">
                        <div className="offering-icon">⚡</div>
                        <p>Instant Productivity</p>
                    </div>
                    <div className="offering-card">
                        <div className="offering-icon">🌍</div>
                        <p>Expense Management</p>
                    </div>
                    <div className="offering-card">
                        <div className="offering-icon">⚡</div>
                        <p>Advanced Technology</p>
                    </div>
                </div>
            </div>

            <div className="sidebar-spacer"></div>

            <nav className="sidebar-footer">
                <a href="#contact">Contact</a>
                <a href="#social">Social</a>
                <a href="#address">Address</a>
                <a href="#legal">Legal Terms</a>
            </nav>
        </aside>
    );
}

export default Sidebar;