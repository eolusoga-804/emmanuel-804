import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Skills from "@/components/Skills/Skills";
import Services from "@/components/Services/Services";
import Projects from "@/components/Projects/Projects";
import WhyWorkWithMe from "@/components/WhyWorkWithMe/WhyWorkWithMe";
import DevelopmentPhilosophy from "@/components/DevelopmentPhilosophy/DevelopmentPhilosophy";
import Workflow from "@/components/Workflow/Workflow";
import Statistics from "@/components/Statistics/Statistics";
import CareerJourney from "@/components/CareerJourney/CareerJourney";
import Testimonials from "@/components/Testimonials/Testimonials";
import FAQ from "@/components/FAQ/FAQ";
import Footer from "@/components/Footer/Footer";
import HomeCallToAction from "@/components/HomeCallToAction/HomeCallToAction";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <main className={styles["home-page"]} id="home">
        <Hero />
        <About />
        <Skills />
        <Services />
        {/* Render only the featured projects in the Home showcase. */}
        <Projects view="home" />
        <WhyWorkWithMe />
        <DevelopmentPhilosophy />
        <Workflow />
        <Statistics />
        <CareerJourney />
        <Testimonials />
        <FAQ />
        {/* Place the contact invitation after the FAQ section. */}
        <HomeCallToAction />
      </main>
      <Footer />
    </>
  );
}
