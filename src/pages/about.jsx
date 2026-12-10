import { useEffect } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useContent } from "../content-store";
import "../styles/about.css";

const aboutNavLinks = [
  { label: "About me", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

const AboutPage = () => {
  const { content } = useContent();

  useEffect(() => {
    const cards = document.querySelectorAll(".about-main .spotlight-card");

    const handleMouseMove = (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
      event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
    };

    cards.forEach((card) => {
      card.addEventListener("mousemove", handleMouseMove);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("mousemove", handleMouseMove);
      });
    };
  }, []);

  return (
    <>
      <Navbar
        brand={content.profile.shortName}
        brandHref="/"
        activeLabel="About me"
        links={aboutNavLinks}
      />

      <main className="about-main">
        <section className="about-hero">
          <h1>VUSANI EARL</h1>
          <div className="about-hero-glow" aria-hidden="true" />
        </section>

        <section className="about-row about-row-architect">
          <div className="about-media">
            <img
              alt="Vusani Earl Portrait"
              src="/media/AWS02.jpeg"
            />
          </div>
          <div className="about-panel spotlight-card">
            <div className="about-panel-inner">
              <h2>Who Am I?</h2>
              <p>
                My name is Vusani Earl Mulaudzi, sometimes known as Sir Earl on social platforms or V/Ani by close friends.
                I am a software engineering student at Eduvos and, as of 2026, I am in my second year. I am a proud Venda man shaped by village principles and refined by the city, with a strong love for creating work that leaves a lasting impact.


              </p>
            </div>
          </div>
        </section>

        <section className="about-row about-row-academic">
          <div className="about-panel about-panel-low spotlight-card">
            <div className="about-panel-inner">
              <h3 className="text-primary">Foundation</h3>
              <p>
                My academic foundation began with a short course after matric and has grown through a Bachelor of Science in Software Engineering. I have developed practical skills in SQL databases, JavaScript, CSS, HTML, React, and web development, alongside intermediate knowledge of C++, Java, and Python.
              </p>
            </div>
          </div>
          <div className="about-media">
            <img
              alt="Education Sketch"
              className="blend-luminosity"
              src="/media/helloworld.jpeg"
            />
          </div>
        </section>

        <section className="about-row about-row-genesis">
          <div className="about-media">
            <img
              alt="Genesis Sketch"
              className="blend-luminosity"
              src="/media/SUIT01.jpeg"
            />
          </div>
          <div className="about-panel spotlight-card">
            <div className="about-panel-inner">
              <h3 className="text-tertiary">My Story</h3>
              <p>
                My interest in development started with a habit of solving problems. As a child, I sketched ideas for machines that could purify air around industrial smoke stacks. I loved reading and spent hours watching documentaries to understand how the world works.
                Combining that scientific curiosity with my love for technology made software engineering a natural choice.
              </p>
            </div>
          </div>
        </section>

        <section className="about-row about-row-beyond">
          <div className="about-panel about-panel-container spotlight-card">
            <div className="about-panel-inner">
              <h3>Beyond the Terminal</h3>
              <p className="lead">
                Outside development, I enjoy gaming, reading, and watching documentaries. I often spend my free time exploring new problems and ideas, even when it means sacrificing sleep. When something becomes part of your daily life, the best response is to keep learning and improving at it.
              </p>
            </div>
          </div>
          <div className="about-media">
            <img
              alt="Beyond Terminal Sketch"
              className="blend-luminosity"
              src="/media/nightskypic.jpeg"
            />
          </div>
        </section>

        <section className="about-row about-row-systems">
          <div className="about-media">
            <img
              alt="Landscape"
              className="blend-luminosity"
              src="/media/RANDOM04.jpeg"
            />
          </div>
          <div className="about-panel spotlight-card">
            <div className="about-panel-inner">
              <h3 className="text-tertiary">Systems Thinking</h3>
              <ul className="about-list">
                <li>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    code_blocks
                  </span>
                  <span>Modular Architecture: Building decoupled components for maximum reusability.</span>
                </li>
                <li>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    speed
                  </span>
                  <span>Performance First: Optimizing rendering pathways as a baseline requirement.</span>
                </li>
                <li>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    design_services
                  </span>
                  <span>Design Fidelity: creating interfaces that are thoughtful, clear, and intentionally crafted.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="about-row about-row-arsenal">
          <div className="about-panel about-panel-lowest spotlight-card">
            <div className="about-panel-inner">
              <h3 className="text-primary">Technical Arsenal</h3>
              <div className="about-arsenal">
                <div className="about-arsenal-card">
                  <p className="arsenal-label text-primary">FRONTEND</p>
                  <p>React, Tailwind</p>
                </div>
                <div className="about-arsenal-card">
                  <p className="arsenal-label text-tertiary">BACKEND</p>
                  <p>Node.js, Python, PostgreSQL</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-media">
            <img
              alt="Technical Arsenal"
              className="blend-luminosity"
              src="/media/AWS01.jpeg"
            />
          </div>
        </section>
      </main>

      <Footer brand="VUSANI EARL" copyright="© 2026 Vusani Earl Mulaudzi." />
    </>
  );
};

export default AboutPage;
