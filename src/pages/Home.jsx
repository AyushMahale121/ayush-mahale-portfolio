import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";
import Documentation from "../sections/Documentation";
import Contact from "../sections/Contact";
import { usePageMeta } from "../lib/seo";

export default function Home() {
  usePageMeta({
    title:
      "Ayush Mahale — Business Analyst | Product Development | Data Analytics",
    description:
      "Portfolio of Ayush Mahale, an aspiring Business Analyst targeting Dubai. Requirements analysis, workflow design and independent product development — with AMVett, an independently built recruitment platform, ICY, a local AI engineering assistant, and a Recruitment Analytics project using SQL and Power BI design.",
  });

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Documentation />
      <Contact />
    </>
  );
}
