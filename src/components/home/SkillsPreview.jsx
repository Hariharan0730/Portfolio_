
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import skillsData from "../../data/skillsData";
import "../../styles/home/skills-preview.css";

function SkillsPreview() {
    return (
        <section className="skills-preview" id="skills">
            <div className="skills-glow skills-glow-one"></div>
            <div className="skills-glow skills-glow-two"></div>

            <div className="skills-container">
                <div className="skills-heading">
                    <div className="skills-heading-left">
                        <span className="skills-eyebrow" data-reveal="repeat">
                            <span className="skills-eyebrow-dot"></span>
                            03 / TECHNICAL ARSENAL
                        </span>

                        <h2 data-reveal="repeat">
                            My Creative
                            <br />
                            <span>Toolkit.</span>
                        </h2>
                    </div>

                    <div className="skills-heading-right">
                        <p data-reveal="repeat">
                            A collection of technologies I use to build
                            modern interfaces, powerful applications
                            and meaningful digital experiences.
                        </p>

                        <Link
                            to="/skills"
                            className="skills-explore-link"
                            data-reveal="repeat"
                        >
                            EXPLORE ALL SKILLS
                            <FiArrowUpRight />
                        </Link>
                    </div>
                </div>

                <div className="skills-top-line" data-reveal="bottom">
                    <span>TECHNOLOGIES I WORK WITH</span>
                    <span>01 — 10</span>
                </div>

                <div className="skills-grid">
                    {skillsData.map((skill, index) => (
                        <article
                            className="skill-card"
                            key={skill.id}
                            style={{ "--card-index": index }}
                            data-reveal="bottom"
                        >
                            <div className="skill-card-header">
                                <span className="skill-card-number">
                                    {String(skill.id).padStart(2, "0")}
                                </span>

                                <span className="skill-card-category">
                                    {skill.category}
                                </span>
                            </div>

                            <div className="skill-main">
                                <div className="skill-logo-box">
                                    <img
                                        src={skill.logo}
                                        alt={`${skill.name} logo`}
                                        className="skill-logo"
                                        loading="lazy"
                                    />
                                </div>

                                <div className="skill-details">
                                    <h3>{skill.name}</h3>
                                    <span>TECHNOLOGY</span>
                                </div>
                            </div>

                            <div className="skill-card-bottom">
                                <div className="skill-level-info">
                                    <span>PROFICIENCY</span>
                                    <span>{skill.percentage}%</span>
                                </div>

                                <div className="skill-progress">
                                    <div
                                        className="skill-progress-fill"
                                        style={{
                                            "--skill-width": `${skill.percentage}%`
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="skills-bottom-note" data-reveal="bottom">
                    <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
                    <span>
                        MORE SKILLS. MORE POSSIBILITIES.
                        <FiArrowUpRight />
                    </span>
                </div>
            </div>
        </section>
    );
}

export default SkillsPreview;
