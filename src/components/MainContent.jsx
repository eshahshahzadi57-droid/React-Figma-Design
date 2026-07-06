import React from "react";
import heroImage from "../assets/header-image.png";
import stat1 from "../assets/Bento01.png";
import stat2 from "../assets/Bento02.png";
import stat3 from "../assets/Bento03.png";
import stat4 from "../assets/Bento04.png";
import reliable1 from "../assets/Benefit-image.png";
import reliable2 from "../assets/Benefit-image2.png";
import mobileImage from "../assets/Image.png";
import feature1 from "../assets/Icon-container.png";
import feature2 from "../assets/Icon-container2.png";
import feature3 from "../assets/Icon-container3.png";
import feature4 from "../assets/Icon-container4.png";
import girlImage from "../assets/CTA-content.png";
import "./MainContent.css";

function MainContent() {

    //111111111111111111
    const companies = [
        { name: "Blooming", icon: "=" },
        { name: "BuildRight", icon: "=" },
        { name: "Flowbot", icon: "=" },
        { name: "EXPOR", icon: "=" },
        { name: "Redo", icon: "=" },
    ];

    // will do icons part later


    //22222222222222
    const stats = [
        {
            id: 1,
            image: stat1,
        },
        {
            id: 2,
            image: stat2,
        },
        {
            id: 3,
            image: stat3,
        },
        {
            id: 4,
            image: stat4,
        },
    ];


    // 3333333333
    const reliableCards = [
        {
            id: 1,
            image: reliable1,
            title: "Scale Your Team, Not Your Card Expenses",
            description:
                "Issue virtual and physical cards at no additional cost to support teams of any size.",
        },
        {
            id: 2,
            image: reliable2,
            title: "Effortless Paper-Tracking, Mobile Convenience",
            description:
                "Get precise control—all with the ability to lock and unlock cards and restrict any type of spend.",
        },
    ];


    // 444444444444
    const features = [
        {
            id: 1,
            image: feature1,
            title: "Safe Storage",
        },
        {
            id: 2,
            image: feature2,
            title: "Secure",
        },
        {
            id: 3,
            image: feature3,
            title: "Earn Interest",
        },
        {
            id: 4,
            image: feature4,
            title: "Family Plans",
        },
    ];


    return (
        <main className="main-content">

            {/*AAAAAAAAAA*/}
            <section className="hero-section">
                <div className="hero-wrapper">
                    <img
                        src={heroImage}
                        alt="Hero"
                        className="hero-image"
                    />
                </div>

                <div className="hero-text">
                    <h2>
                        We escalate transfer efficiency
                        <br />
                        and productivity.
                    </h2>
                </div>
            </section>

            {/* BBBBBBBBBBBBB */}
            <section className="companies-section">
                <div className="companies-container">
                    {companies.map((company) => (
                        <div key={company.name} className="company-item">
                            <span className="company-icon">{company.icon}</span>
                            <span className="company-name">{company.name}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* CCCCCCCCCCCCCCCCC */}
            <section className="stats-section">

                <h2 className="stats-title">
                    Get More Done In A Week
                </h2>

                <p className="stats-subtitle">
                    Maximize your productivity with smarter tools designed to streamline
                    your workflow to automate tasks, stay organized.
                </p>

                <div className="stats-grid">
                    {stats.map((stat) => (
                        <div className="stat-card" key={stat.id}>
                            <img
                                src={stat.image}
                                alt={`Stat ${stat.id}`}
                                className="stat-image"
                            />
                        </div>
                    ))}
                </div>

            </section>



            {/* DDDDDDDDDDDDD */}

            <section className="reliable-section">

                <h2 className="reliable-title">
                    The Most Reliable App
                </h2>

                <div className="reliable-grid">

                    {reliableCards.map((card) => (

                        <div className="reliable-card" key={card.id}>

                            <img
                                src={card.image}
                                alt={card.title}
                                className="reliable-image"
                            />

                            <h3 className="reliable-card-title">
                                {card.title}
                            </h3>

                            <p className="reliable-card-description">
                                {card.description}
                            </p>

                        </div>

                    ))}

                </div>

            </section>


            {/* EEEEEEEEEEEEEEEEEEEE */}

            <section className="mobile-image-section">

                <img
                    src={mobileImage}
                    alt="Mobile App"
                    className="mobile-image"
                />

            </section>

            {/* FFFFFFFFFFFFFF */}
            {/* FIRST CLASS SOFTWARE */}

<section className="features-section">

    <h2 className="features-title">
        First Class Software
    </h2>

    <p className="features-subtitle">
        Get real-time insights, seamless transactions, and advanced
        tools to manage your wealth effortlessly.
    </p>

    <div className="features-grid">

        {features.map((feature) => (

            <div className="feature-card" key={feature.id}>

                <img
                    src={feature.image}
                    alt={feature.title}
                    className="feature-image"
                />

                <p className="feature-title">
                    {feature.title}
                </p>

            </div>

        ))}

    </div>

</section>




{/* GGGGGGGGGGGGGGG */}

            <section className="girl-image-section">

                <img
                    src={girlImage}
                    alt="Girl App"
                    className="girl-image"
                />

            </section>



///ssssssssssss
{/* HHHHHHHHHHHHHHH */}
{/* FOOTER SECTION */}
<footer className="site-footer">
    <div className="footer-container">
        
        <div className="footer-brand-section">
            <div className="footer-logo">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 7H20M20 7L16 3M20 7L16 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M20 17H4M4 17L8 13M4 17L8 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
            <h1 className="footer-brand-name">Etran</h1>
        </div>


        <div className="footer-links-section">
            <div className="footer-column contact-column">
                <span className="column-title">Contact</span>
                <a href="mailto:hello@figma.com" className="footer-link">hello@figma.com</a>
                <a href="#instagram" className="footer-link">Instagram</a>
                <a href="#x" className="footer-link">X</a>
                <a href="#linkedin" className="footer-link">LinkedIn</a>
            </div>
            
            <div className="footer-column legal-column">
                <a href="#terms" className="footer-link legal-link">Terms & Conditions</a>
                <a href="#privacy" className="footer-link legal-link">Privacy</a>
            </div>
        </div>

    </div>
</footer>
        </main>
    );
}

export default MainContent;