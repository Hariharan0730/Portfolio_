
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import "../../styles/home/about-preview.css";

function AboutPreview() {
    return (
        <section className="about-preview" id="about">
            <div className="skills-glow skills-glow-one"></div>
            <div className="skills-glow skills-glow-two"></div>

            <div className="about-container">
                <span className="skills-eyebrow" data-reveal="repeat">
                    <span className="skills-eyebrow-dot"></span>
                    01 / ABOUT ME
                </span>

                <h2 data-reveal="repeat">
                    Building digital
                    <br />
                    <span>experiences.</span>
                </h2>

                <p data-reveal="repeat">
                    I'm an AI & Data Science student and MERN Stack Developer
                    passionate about building modern web applications,
                    solving problems and exploring new technologies.
                </p>

                <Link to="/about" className="about-link" data-reveal="repeat">
                    MORE ABOUT ME <FiArrowUpRight />
                </Link>
            </div>

            <div className="about-decoration">ABOUT</div>
        </section>
    );
}

export default AboutPreview;
