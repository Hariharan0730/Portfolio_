
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import "../../styles/home/cta.css";

function CTA() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    section.classList.add("cta-visible");
                    observer.unobserve(section);
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(section);

        const handleMouseMove = (e) => {
            const rect = section.getBoundingClientRect();
            section.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
            section.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        };

        section.addEventListener("mousemove", handleMouseMove);

        return () => {
            observer.disconnect();
            section.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <section className="cta-section" ref={sectionRef}>
            <div className="cta-orb cta-orb-one"></div>
            <div className="cta-orb cta-orb-two"></div>

            <div className="cta-grid-pattern"></div>

            <div className="cta-container">
                <div className="cta-top">
                    <span className="cta-label" data-reveal="repeat">
                        <span className="cta-status-dot"></span>
                        04 / WHAT'S NEXT?
                    </span>

                    <span className="cta-available" data-reveal="repeat">
                        AVAILABLE FOR OPPORTUNITIES
                    </span>
                </div>

                <div className="cta-heading-wrap">
                    <h2 className="cta-heading" data-reveal="repeat">
                        HAVE A
                        <br />
                        PROJECT<span className="cta-orange">?</span>
                        <br />
                        <span className="cta-outline">LET'S BUILD IT.</span>
                    </h2>

                    <div className="cta-side-text" data-reveal="repeat">
                        <span>IDEAS INTO</span>
                        <span className="cta-side-highlight">REALITY.</span>
                        <span>ONE LINE AT A TIME.</span>
                    </div>
                </div>

                <div className="cta-bottom">
                    <p data-reveal="repeat">
                        Have an idea, a project, or an opportunity?
                        Let's connect and create something meaningful together.
                    </p>

                    <div className="cta-actions">
                        <Link to="/contact" className="cta-primary" data-reveal="repeat">
                            <span>LET'S TALK</span>
                            <FiArrowUpRight className="cta-button-arrow" />
                        </Link>

                        <Link to="/projects" className="cta-secondary" data-reveal="repeat">
                            EXPLORE MY WORK
                            <FiArrowUpRight />
                        </Link>
                    </div>
                </div>

                <div className="cta-footer-line">
                    <span data-reveal="repeat">
                        GOOD IDEAS DESERVE GREAT EXECUTION.
                    </span>
                    <span data-reveal="repeat">
                        LET'S MAKE IT HAPPEN <FiArrowUpRight />
                    </span>
                </div>
            </div>
        </section>
    );
}

export default CTA;
