import React from 'react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import Recognition from '../components/Recognition';
import GitHubContributions from '../components/GitHubContributions';
import Projects from '../components/Projects';
import About from '../components/About';
import TechStack from '../components/TechStack';
import Contact from '../components/Contact';
import SectionHUD from '../components/SectionHUD';
import { scrollToSection } from '../utils/scroll';

const Home = () => {
    return (
        <main>
            <SEO
                title="Home"
                description="Bayu Permana - Data Systems Engineer and Full-Stack Developer portfolio."
                tags={['Portfolio', 'Software Engineer', 'Data Systems', 'Full-Stack Developer', 'React', 'TypeScript', 'Python']}
            />
            <SectionHUD />
            <Hero scrollToSection={scrollToSection} />
            <Recognition />
            <GitHubContributions />
            <Projects />
            <About />
            <TechStack />
            <Contact />
        </main>
    );
};

export default Home;
