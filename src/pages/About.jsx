
import { Link } from "react-router-dom";
import {
    FiArrowUpRight,
    FiCode,
    FiDatabase,
    FiLayers,
    FiMonitor,
    FiBookOpen,
    FiMapPin
} from "react-icons/fi";

import focusData from "../data/aboutData";
import "../styles/pages/about.css";

const focusIcons = {
    code: <FiCode />,
    database: <FiDatabase />,
    layers: <FiLayers />,
    monitor: <FiMonitor />
};

function About() {
    return (
        <main className="about-page">
            <section className="about-main">
                <div
                    className="about-topline"
                    data-reveal="repeat"
                >
                    <span className="about-status">
                        <span className="about-status-dot"></span>
                        ABOUT ME
                    </span>
                </div>

                <div className="about-layout">
                    <div className="about-intro">
                        <span
                            className="about-kicker"
                            data-reveal="repeat"
                        >
                            GET TO KNOW ME
                        </span>

                        <h1 data-reveal="repeat">
                            BUILDING
                            <span className="about-outline"> DIGITAL</span>
                            <br />
                            EXPERIENCES
                            <span className="about-orange">.</span>
                        </h1>

                        <p
                            className="about-description"
                            data-reveal="repeat"
                        >
                            I'm Hariharan, a MERN Stack Developer focused on
                            building modern web applications, meaningful
                            digital experiences and practical solutions.
                        </p>

                        <div
                            className="about-location"
                            data-reveal="repeat"
                        >
                            <FiMapPin />
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Thirukkalukundram%2C+Chengalpattu%2C+Tamil+Nadu%2C+India"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="footer-location-link"
                            >
                                <span>
                                    Thirukkalukundram, Chengalpet, Tamil Nadu, India
                                </span>
                            </a>
                        </div>

                        <div
                            className="about-actions"
                            data-reveal="repeat"
                        >
                            <Link
                                to="/projects"
                                className="about-button-primary"
                            >
                                EXPLORE PROJECTS
                                <FiArrowUpRight />
                            </Link>

                            <Link
                                to="/connect"
                                className="about-button-secondary"
                            >
                                LET'S CONNECT
                            </Link>
                        </div>
                    </div>

                    <div
                        className="about-profile"
                        data-reveal="repeat"
                        data-direction="right"
                    >
                        <div
                            className="about-profile-heading"
                            data-reveal="repeat"
                        >
                            <span>WHO I AM</span>
                            <h2>Developer & Creator</h2>
                        </div>

                        <div className="about-profile-content">
                            <p data-reveal="repeat">
                                I enjoy transforming ideas into functional
                                and visually engaging digital products.
                                My approach combines clean code, thoughtful
                                design and continuous learning.
                            </p>

                            <p data-reveal="repeat">
                                From responsive interfaces to full-stack
                                applications, I focus on creating solutions
                                that are simple to use and built to perform.
                            </p>
                        </div>

                        <div
                            className="about-profile-footer"
                            data-reveal="repeat"
                        >
                            <span>CREATIVE THINKING</span>
                            <span>CONTINUOUS LEARNING</span>
                        </div>
                    </div>
                </div>
                <div
                    className="about-career-objective"
                    data-reveal="repeat"
                >
                    <div className="about-career-heading">
                        <span className="about-kicker">MY CAREER GOAL</span>
                        <h2>
                            CAREER OBJECTIVE<span>.</span>
                        </h2>
                    </div>

                    <p>
                        To build a successful career as a developer by creating
                        user-friendly and efficient web applications. I aim to
                        improve my technical skills, learn new technologies and
                        contribute to meaningful projects.
                    </p>
                </div>
                
                <div className="about-bottom-grid">
                    <section className="about-focus">
                        <div
                            className="about-section-heading"
                            data-reveal="repeat"
                        >
                            <div>
                                <span className="about-kicker">
                                    MY EXPERTISE
                                </span>
                                <h2>
                                    WHAT I DO<span>.</span>
                                </h2>
                            </div>

                            <span className="about-section-count">
                                01 — 04
                            </span>
                        </div>

                        <div className="about-focus-grid">
                            {focusData.map((item, index) => (
                                <article
                                    className="about-focus-card"
                                    key={item.title}
                                    data-reveal="repeat"
                                    style={{
                                        "--reveal-delay": `${index * 100}ms`
                                    }}
                                >
                                    <div className="about-focus-card-top">
                                        <span>
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <div className="about-focus-icon">
                                            {focusIcons[item.icon]}
                                        </div>
                                    </div>

                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <aside className="about-education">
                        <div
                            className="about-section-heading"
                            data-reveal="repeat"
                        >
                            <div>
                                <span className="about-kicker">
                                    MY BACKGROUND
                                </span>
                                <h2>
                                    EDUCATION<span>.</span>
                                </h2>
                            </div>
                        </div>

                        <div
                            className="about-education-card"
                            data-reveal="repeat"
                        >
                            <div className="about-education-icon">
                                <FiBookOpen />
                            </div>

                            <span className="about-education-label">
                                BACHELOR'S DEGREE
                            </span>

                            <h3>
                                Artificial Intelligence
                                & Data Science
                            </h3>

                            <p>
                                Asan Memorial College of Engineering
                                and Technology
                            </p>

                            <div className="about-education-divider"></div>

                            <div className="about-education-meta">
                                <span>UNDERGRADUATE</span>
                                <span>AI & DS</span>
                            </div>
                        </div>

                        <div
                            className="about-quote"
                            data-reveal="repeat"
                        >
                            <span>MY APPROACH</span>
                            <p>
                                "Learn continuously. Build thoughtfully.
                                Improve every day."
                            </p>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
}

export default About;
