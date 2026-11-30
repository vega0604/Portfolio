import Header from '@components/layout/Header/Header';
import Footer from '@components/layout/Footer/Footer';
import Section from '@components/layout/Section/Section';
import Hero from '@components/hero/Hero/Hero';
import CardStack from '@components/deck/CardStack/CardStack';
import ExperienceCard from '@components/cards/ExperienceCard/ExperienceCard';
import ProjectCard from '@components/cards/ProjectCard/ProjectCard';
import InvolvementItem from '@components/cards/InvolvementItem/InvolvementItem';
import useCardStack from '@hooks/useCardStack';
import { experienceCard, projectCard } from '@utils/deck';
import { EXPERIENCE } from '@data/experience';
import { PROJECTS } from '@data/projects';
import { INVOLVEMENT } from '@data/involvement';
import styles from './App.module.css';

function App() {
    const experience = useCardStack();
    const projects = useCardStack();

    return (
        <>
            <a href="#main" className="skip-link">Skip to main content</a>
            <Header />
            <main id="main" tabIndex={-1} className={styles.main}>
                <div className={styles.content}>
                    <Hero />

                    <Section id="experience" title="Experience" stack={experience} controls="experience-list">
                        <CardStack id="experience-list" stack={experience} layout="list">
                            {EXPERIENCE.map((entry, i) => (
                                <ExperienceCard key={`${entry.org}-${entry.role}`} {...entry} {...experienceCard(i)} />
                            ))}
                        </CardStack>
                    </Section>

                    <Section id="projects" title="Projects" stack={projects} controls="projects-list">
                        <CardStack id="projects-list" stack={projects} layout="grid">
                            {PROJECTS.map((project, i) => (
                                <ProjectCard key={project.name} project={project} {...projectCard(i)} />
                            ))}
                        </CardStack>
                    </Section>

                    <Section id="involvement" title="Involvement" size="small">
                        <div className={styles.involvement}>
                            {INVOLVEMENT.map((item) => (
                                <InvolvementItem key={`${item.org}-${item.role}`} {...item} />
                            ))}
                        </div>
                    </Section>
                </div>
            </main>
            <Footer />
        </>
    );
}

export default App;
