
import Hero from "../components/home/Hero";
import AboutPreview from "../components/home/AboutPreview";
import ProjectsPreview from "../components/home/ProjectsPreview";
import SkillsPreview from "../components/home/SkillsPreview";
import CTA from "../components/home/CTA";
import "../styles/pages/home.css";

function Home() {
    return (
        <main className="home-page">
            <Hero />

            <section className="home-about-wrapper" data-reveal="bottom">
                <AboutPreview />
            </section>

            <section className="home-projects-wrapper" data-reveal="left">
                <ProjectsPreview />
            </section>

            <section className="home-skills-wrapper" data-reveal="right">
                <SkillsPreview />
            </section>

            <section className="home-cta-wrapper" data-reveal="top">
                <CTA />
            </section>
        </main>
    );
}

export default Home;
