
import { FiArrowUpRight } from "react-icons/fi";
import skillGroups from "../data/skillData";
import "../styles/pages/skills.css";

function Skills() {
    return (
        <main className="skills-page">
            <div className="skills-container">

                <div
                    className="skills-topline"
                    data-reveal="repeat"
                >
                    <span className="skills-status">
                        <span className="skills-status-dot"></span>
                        MY SKILLS
                    </span>
                </div>

                <section className="skills-hero">
                    <div className="skills-hero-content">
                        <span
                            className="skills-kicker"
                            data-reveal="repeat"
                        >
                            WHAT I WORK WITH
                        </span>

                        <h1 data-reveal="repeat">
                            MY TECH
                            <span> STACK.</span>
                        </h1>

                        <p data-reveal="repeat">
                            Technologies and tools I use to build
                            responsive interfaces, develop applications
                            and bring digital ideas to life.
                        </p>
                    </div>

                    <div
                        className="skills-hero-side"
                        data-reveal="repeat"
                    >
                        <span>DEVELOPMENT</span>
                        <strong>01<span> / </span>04</strong>
                        <span>CONTINUOUS LEARNING</span>
                    </div>
                </section>

                <section className="skills-grid">
                    {skillGroups.map((group, index) => {
                        const CategoryIcon = group.icon;

                        return (
                            <article
                                className="skills-card"
                                key={group.number}
                                data-reveal="repeat"
                                style={{
                                    "--reveal-delay": `${index * 100}ms`
                                }}
                            >
                                <div className="skills-card-header">
                                    <span className="skills-card-number">
                                        {group.number}
                                    </span>

                                    <div className="skills-category-icon">
                                        <CategoryIcon />
                                    </div>
                                </div>

                                <h2>{group.title}</h2>

                                <div className="skills-divider"></div>

                                <div className="skills-list">
                                    {group.skills.map((skill, skillIndex) => {
                                        const SkillIcon = skill.icon;

                                        return (
                                            <div
                                                className="skill-item"
                                                key={skill.name}
                                                data-reveal="repeat"
                                                style={{
                                                    "--reveal-delay": `${skillIndex * 60}ms`
                                                }}
                                            >
                                                <span className="skill-item-icon">
                                                    <SkillIcon />
                                                </span>

                                                <span>{skill.name}</span>

                                                <FiArrowUpRight className="skill-arrow" />
                                            </div>
                                        );
                                    })}
                                </div>
                            </article>
                        );
                    })}
                </section>

                <section className="skills-bottom">
                    <div data-reveal="repeat">
                        <span className="skills-kicker">
                            ALWAYS EVOLVING
                        </span>

                        <h2>
                            LEARN. BUILD. <span>IMPROVE.</span>
                        </h2>
                    </div>

                    <p data-reveal="repeat">
                        Exploring new technologies and improving
                        my development skills through practical projects.
                    </p>
                </section>

            </div>
        </main>
    );
}

export default Skills;
