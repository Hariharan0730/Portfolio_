
import { Link } from "react-router-dom";
import {
    FiArrowUpRight,
    FiArrowUp,
    FiGithub,
    FiLinkedin,
    FiInstagram,
    FiMail,
    FiMapPin
} from "react-icons/fi";
import "../styles/components/footer.css";

function Footer() {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-main">

                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            PORTFOLIO<sup>®</sup>
                        </Link>

                        <p className="footer-description">
                            Building meaningful digital experiences through
                            creativity, clean code and modern technologies.
                        </p>

                        <div className="footer-location">
                            <FiMapPin />
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Thirukkalukundram%2C+Chengalpattu%2C+Tamil+Nadu%2C+India"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="footer-location-link"
                            >
                                <span>Thirukkalukundram, Chengalpet, Tamil Nadu, India</span>
                            </a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h3>EXPLORE</h3>
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/skills">Skills</Link>
                        <Link to="/projects">Projects</Link>
                        <Link to="/contact">Contact</Link>
                    </div>

                    <div className="footer-connect">
                        <h3>LET'S CONNECT</h3>

                        <p>
                            Have an idea or a project in mind?
                            Let's create something meaningful.
                        </p>

                        <Link to="/contact" className="footer-contact-link">
                            GET IN TOUCH
                            <FiArrowUpRight />
                        </Link>

                        <div className="footer-socials">
                            <a href="https://github.com/Hariharan0730" target="_blank" rel="noreferrer" aria-label="GitHub">
                                <FiGithub />
                            </a>
                            <a href="https://linkedin.com/in/hariharan0730" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                <FiLinkedin />
                            </a>
                            <a href="https://www.instagram.com/the_edtr_" target="_blank" rel="noreferrer" aria-label="Instagram">
                                <FiInstagram />
                            </a>
                            <a
                                href="mailto:haranhari0730@gmail.com"
                                aria-label="Send Email"
                                title="Send Email"
                            >
                                <FiMail />
                            </a>
                        </div>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>© {currentYear} Hariharan. All rights reserved.</p>

                    <span className="footer-bottom-text">
                        CRAFTED WITH CREATIVITY & CODE
                    </span>

                    <button
                        className="footer-top-btn"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                    >
                        BACK TO TOP
                        <FiArrowUp />
                    </button>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
