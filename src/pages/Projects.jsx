
import { useState } from "react";
import {
    FiArrowUpRight,
    FiGithub,
    FiExternalLink,
    FiChevronLeft,
    FiChevronRight
} from "react-icons/fi";

import projectsData from "../data/projectsData";
import "../styles/pages/projects.css";

function Projects() {
    const [currentPage, setCurrentPage] = useState(1);

    const projectsPerPage = 3;
    const totalPages = Math.ceil(projectsData.length / projectsPerPage);

    const startIndex = (currentPage - 1) * projectsPerPage;

    const currentProjects = projectsData.slice(
        startIndex,
        startIndex + projectsPerPage
    );

    return (
        <main className="projects-page">
            <div className="projects-container">

                <div
                    className="projects-topline"
                    data-reveal="repeat"
                >
                    <span className="projects-status">
                        <span className="projects-status-dot"></span>
                        MY PROJECTS
                    </span>
                </div>

                <section className="projects-hero">
                    <div>
                        <span
                            className="projects-kicker"
                            data-reveal="repeat"
                        >
                            THINGS I'VE BUILT
                        </span>

                        <h1 data-reveal="repeat">
                            SELECTED
                            <span> WORKS.</span>
                        </h1>

                        <p data-reveal="repeat">
                            A collection of applications and digital
                            experiences built using modern technologies
                            and practical problem-solving.
                        </p>
                    </div>

                    <div
                        className="projects-hero-side"
                        data-reveal="repeat"
                    >
                        <span>MY PORTFOLIO</span>
                        <strong>
                            {String(projectsData.length).padStart(2, "0")}
                        </strong>
                        <span>PROJECTS</span>
                    </div>
                </section>

                <section className="projects-grid">
                    {currentProjects.map((project, index) => (
                        <article
                            className="project-card"
                            key={project.id}
                            data-reveal="repeat"
                            style={{
                                "--reveal-delay": `${index * 100}ms`
                            }}
                        >


                            <div className="project-card-top">
                                <span>{project.number} / PROJECT</span>

                                <div className="project-card-badges">
                                    <span
                                        className={`project-status ${project.status === "COMPLETED"
                                                ? "completed"
                                                : "ongoing"
                                            }`}
                                    >
                                        <span className="project-status-dot"></span>
                                        {project.status}
                                    </span>

                                    {project.featured && (
                                        <span className="project-featured">
                                            FEATURED
                                        </span>
                                    )}
                                </div>
                            </div>


                            <div className="project-logo">
                                {project.logo ? (
                                    <img
                                        src={project.logo}
                                        alt={`${project.title} logo`}
                                        onError={(e) => {
                                            e.currentTarget.style.display = "none";
                                            e.currentTarget.nextElementSibling.style.display = "flex";
                                        }}
                                    />
                                ) : null}

                                <div
                                    className="project-logo-fallback"
                                    style={{
                                        display: project.logo ? "none" : "flex"
                                    }}
                                >
                                    <strong>
                                        {project.title
                                            .split(" ")
                                            .map((word) => word[0])
                                            .join("")
                                            .slice(0, 2)
                                            .toUpperCase()}
                                    </strong>

                                    <span>{project.category}</span>
                                </div>
                            </div>

                            <span className="project-category">
                                {project.category}
                            </span>

                            <h2>{project.title}</h2>

                            <p>{project.description}</p>

                            <div className="project-tech">
                                {project.technologies.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>

                            <div className="project-card-footer">
                                {project.github ? (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <FiGithub /> GitHub
                                    </a>
                                ) : (
                                    <span className="project-link-disabled">
                                        <FiGithub /> Private
                                    </span>
                                )}

                                {project.live ? (
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Live Preview <FiArrowUpRight />
                                    </a>
                                ) : (
                                    <span className="project-link-disabled">
                                        <FiExternalLink /> Not Available
                                    </span>
                                )}
                            </div>

                        </article>
                    ))}
                </section>

                {totalPages > 1 && (
                    <div
                        className="projects-pagination"
                        data-reveal="repeat"
                    >

                        <button
                            className="pagination-arrow"
                            onClick={() => setCurrentPage((prev) => prev - 1)}
                            disabled={currentPage === 1}
                            aria-label="Previous page"
                        >
                            <FiChevronLeft />
                        </button>

                        <div className="pagination-pages">
                            {Array.from(
                                { length: totalPages },
                                (_, index) => index + 1
                            ).map((page) => (
                                <button
                                    key={page}
                                    className={`pagination-number ${currentPage === page ? "active" : ""
                                        }`}
                                    onClick={() => setCurrentPage(page)}
                                >
                                    {String(page).padStart(2, "0")}
                                </button>
                            ))}
                        </div>

                        <button
                            className="pagination-arrow"
                            onClick={() => setCurrentPage((prev) => prev + 1)}
                            disabled={currentPage === totalPages}
                            aria-label="Next page"
                        >
                            <FiChevronRight />
                        </button>

                    </div>
                )}

                <section className="projects-bottom">
                    <div data-reveal="repeat">
                        <span className="projects-kicker">
                            MORE TO COME
                        </span>

                        <h2>
                            BUILDING WHAT'S
                            <span> NEXT.</span>
                        </h2>
                    </div>

                    <p data-reveal="repeat">
                        Every project is an opportunity to learn,
                        experiment and create something better.
                    </p>
                </section>

            </div>
        </main>
    );
}

export default Projects;
