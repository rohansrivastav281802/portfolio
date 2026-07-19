import React from 'react'
import Hero from '../components/Hero'
import SkillsSection from '../components/SkillsSection'
import ProjectsSection from '../components/ProjectsSection'
import ExperienceSection from '../components/ExperienceSection'
import AboutSection from '../components/AboutSection'
import ContactSection from '../components/ContactSection'
import FooterSection from '../components/FooterSection'

const Home = () => {
  return (
    // <div className="min-h-screen flex justify-center items-center text-5xl font-bold">
    //   <Hero />
    // </div>

    <>
    <Hero />
    <SkillsSection />
    <ProjrctsSection />
     <ExperienceSection />
     <AboutSection />
     <ContactSection />
     <FooterSection />
    </>
  );
};

export default Home;