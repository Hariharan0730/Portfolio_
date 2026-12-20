
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import projectsData from "../../data/projectsData";
import "../../styles/home/projects-preview.css";

function ProjectsPreview() {
    return (
        <section className="projects-preview" id="projects">
            <div className="cta-orb cta-orb-one"></div>
            <div className="cta-orb cta-orb-two"></div>

            <div className="projects-container">
                <div className="projects-header">
                    <div>
                        <span className="skills-eyebrow" data-reveal="repeat">
                            <span className="skills-eyebrow-dot"></span>
                            02 / SELECTED WORK
                        </span>

                        <div className="projects-label"></div>

                        <h2 data-reveal="repeat">
                            Things I've <span>built.</span>
                        </h2>

                        <p data-reveal="repeat">
                            A collection of projects where ideas meet
                            creativity, technology and problem solving.
                        </p>
                    </div>

                    <Link to="/projects" className="projects-view-all" data-reveal="repeat">
                        VIEW ALL PROJECTS <FiArrowUpRight />
                    </Link>
                </div>

                <div className="projects-grid">
                    {projectsData
                        .filter(project => project.featured)
                        .map(project => (
                            <article
                                className="project-card"
                                key={project.id}
                                data-reveal="bottom"
                            >
                                <div className="project-card-top">
                                    <span>
                                        {project.number} / PROJECT
                                    </span>

                                    <FiArrowUpRight className="project-arrow" />
                                </div>

                                <div className="project-card-content">
                                    <span className="project-category">
                                        {project.category}
                                    </span>

                                    <div className="project-title">
                                        <img
                                            src={project.logo}
                                            alt={`${project.title} logo`}
                                        />

                                        <h3>{project.title}</h3>
                                    </div>

                                    <p>{project.description}</p>

                                    <div className="project-tech">
                                        {project.technologies.map(tech => (
                                            <span key={tech}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="project-card-footer">
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            GITHUB <FiArrowUpRight />
                                        </a>
                                    )}

                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            LIVE PROJECT <FiArrowUpRight />
                                        </a>
                                    )}

                                    {!project.github && !project.live && (
                                        <span className="private-project">
                                            PRIVATE PROJECT
                                        </span>
                                    )}
                                </div>
                            </article>
                        ))}
                </div>
            </div>
        </section>
    );
}

export default ProjectsPreview;
