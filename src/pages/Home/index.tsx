import { Hero } from './Hero';
import { MarqueeStrip } from './MarqueeStrip';
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  HobbiesSection,
  LearningSection,
  ProjectsSection,
  StrengthsSection,
} from './Sections';

const Home = () => {
  return (
    <main>
      <Hero />
      <MarqueeStrip />
      <AboutSection />
      <StrengthsSection />
      <ExperienceSection />
      <ProjectsSection />
      <LearningSection />
      <HobbiesSection />
      <ContactSection />
    </main>
  );
};

export default Home;
