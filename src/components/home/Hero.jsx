
import { Link } from "react-router-dom";
import {
    FiArrowUpRight,
    FiArrowDown,
    FiDownload
} from "react-icons/fi";
import ParticleBackground from "./ParticleBackground";
import "../../styles/home/hero.css";

function Hero() {
    return (
        <section className="hero-section">
            <ParticleBackground />

            <div className="hero-content">
                <div className="hero-intro" data-reveal="repeat">
                    <span className="intro-dot"></span>
                    <span className="intro-text">
                        CRAFTING DIGITAL EXPERIENCES
                    </span>
                </div>

                <h1 data-reveal="repeat">
                    Hi, I'm <span className="hero-name">Hariharan</span>
                    <br />
                    <span className="hero-role">MERN Stack</span>
                    <br />
                    Developer.
                </h1>

                <p className="hero-description" data-reveal="repeat">
                    I build modern web applications and digital experiences, creative ideas and powerful technologies.
                </p>

                <div className="hero-skills" data-reveal="repeat">
                    <span>REACT</span>
                    <span>NODE.JS</span>
                    <span>MONGODB</span>
                    <span>EXPRESS</span>
                    <span>JAVASCRIPT</span>
                </div>

                <div className="hero-actions" data-reveal="repeat">
                    <Link to="/projects" className="hero-btn primary-btn">
                        EXPLORE PROJECTS
                        <FiArrowUpRight />
                    </Link>

                    <Link to="/contact" className="hero-btn secondary-btn">
                        CONTACT ME
                    </Link>
                </div>

                <a href="#about" className="hero-scroll" data-reveal="repeat">
                    <span></span>
                    SCROLL TO EXPLORE
                    <FiArrowDown className="scroll-arrow" />
                </a>
            </div>

            <div className="hero-profile-visual" data-reveal="bottom">
                <div className="hero-profile-glow"></div>
                <div className="hero-profile-ring"></div>

                <div className="hero-profile-frame">
                    <img
                        src="/Hariharan_Image.png"
                        alt="Hariharan - MERN Stack Developer"
                        className="hero-profile-image"
                    />
                </div>

                <div className="hero-profile-tag">
                    <span className="hero-profile-tag-line"></span>

                    <div>
                        <strong>HARIHARAN</strong>
                        <small>DEVELOPER & CREATOR</small>
                    </div>

                    <FiArrowUpRight />
                </div>
                <a
                    href="/Hariharan_Resume.pdf"
                    download="Hariharan_Resume.pdf"
                    className="hero-resume-btn"
                >
                    <FiDownload />
                    DOWNLOAD RESUME
                    <FiArrowUpRight />
                </a>

                <div className="hero-profile-index">
                    <span>01</span>
                    <span className="hero-profile-index-line"></span>
                    <span>05</span>
                </div>

                <div className="hero-profile-side-text">
                    BUILDING DIGITAL EXPERIENCES
                </div>

                <div className="hero-profile-corner hero-profile-corner-top"></div>
                <div className="hero-profile-corner hero-profile-corner-bottom"></div>
            </div>
        </section>
    );
}

export default Hero;
