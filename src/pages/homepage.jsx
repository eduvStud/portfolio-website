import { useEffect } from "react";
import { Link } from "react-router-dom";
import { resolveContentAssetUrl, useContent } from "../content-store";
import { navigateWithTransition } from "../navigation";
import "../styles/homepage.css";

const slugify = (value) =>
  value
    ?.toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "";

const HomePage = () => {
  const { content } = useContent();
  const projects = content.projects.slice(0, 4);
  const partners = content.partners.slice(0, 6);
  const posts = content.posts.filter((post) => post.status !== "draft").slice(0, 4);

  useEffect(() => {
    const title = document.querySelector(".hero-title");
    const windImage = document.querySelector(".wind-backdrop img");
    const petalLayer = document.querySelector(".petal-layer");
    const navigation = document.querySelector(".homepage-design nav");
    let animationFrame;
    let wind = 0;
    let lastScroll = window.scrollY;

    const handleMouseMove = (event) => {
      const x = (event.clientX - window.innerWidth / 2) / 50;
      const y = (event.clientY - window.innerHeight / 2) / 50;
      document.querySelectorAll(".project-img-wrapper").forEach((wrapper) => {
        wrapper.style.boxShadow = `${20 + x}px ${20 + y}px 0 var(--flower-blue)`;
      });
    };

    const animate = () => {
      const scrollY = window.scrollY;
      if (title) title.style.transform = `translateX(-${scrollY * 0.2}px)`;
      if (navigation) {
        navigation.classList.toggle("is-hidden", scrollY >= window.innerHeight * 0.8);
      }

      const gust = Math.max(-1, Math.min(1, (scrollY - lastScroll) * 0.015));
      lastScroll = scrollY;
      wind += (gust - wind) * 0.05;
      const breeze = Math.sin(Date.now() * 0.0012) * 0.35;
      const bend = Math.min(1, scrollY / window.innerHeight) * 1.5;

      if (windImage) {
        windImage.style.transform =
          `rotate(${breeze + wind * 1.2 + bend * 0.4}deg) ` +
          `skewX(${(breeze + wind * 1.2) * 0.9}deg) scale(1.02)`;
      }
      if (petalLayer) {
        petalLayer.style.transform =
          `translateX(${wind * -45}px) skewX(${wind * 12}deg)`;
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", handleMouseMove);
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="homepage-design">
      <nav aria-label="Primary navigation">
        <Link className="nav-logo" to="/" onClick={(event) => navigateWithTransition(event, "/")}>
          VE. STUDIO
        </Link>
        <div className="nav-links">
          <Link to="/about" onClick={(event) => navigateWithTransition(event, "/about")}>
            Catalogue / 01
          </Link>
          <Link to="/projects" onClick={(event) => navigateWithTransition(event, "/projects")}>
            Gallery / 02
          </Link>
          <Link to="/blog" onClick={(event) => navigateWithTransition(event, "/blog")}>
            Journals / 03
          </Link>
          <Link to="/partners" onClick={(event) => navigateWithTransition(event, "/partners")}>
            Partners / 04
          </Link>
          <Link to="/contact#faq" onClick={(event) => navigateWithTransition(event, "/contact#faq")}>
            FAQ / 05
          </Link>
          <Link to="/contact" onClick={(event) => navigateWithTransition(event, "/contact")}>
            Inquiry / 06
          </Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="wind-backdrop" aria-hidden="true">
          <img src="/media/hero-dutch-floral.jpg" alt="Dutch floral still life" />
          <div className="wind-overlay" />
          <div className="petal-layer">
            <span className="petal p1" />
            <span className="petal p2" />
            <span className="petal p3" />
            <span className="petal p4" />
            <span className="petal p5" />
            <span className="petal p6" />
          </div>
        </div>
        <div className="hero-title">VUSANI<br />EARL</div>
        <div className="hero-subtitle">
          Mulaudzi — UI Artisan &amp; System Architect
        </div>
      </section>

      <section className="about" id="about">
        <div>
          <span className="section-label">Inventory — About Me</span>
          <h2 className="about-text">
            I build digital interfaces with the <span>density of oil paint</span>{" "}
            and the <span>logic of a grid system.</span> Every pixel is a deliberate stroke.
          </h2>
          <div className="metadata">
            <div className="meta-item">
              <b>Medium</b>
              React, JavaScript, Node.js, SQL, and purposeful CSS
            </div>
            <div className="meta-item">
              <b>Dimensions</b>
              Responsive interfaces for every viewport
            </div>
          </div>
          <Link className="section-link" to="/about" onClick={(event) => navigateWithTransition(event, "/about")}>
            Read my story
          </Link>
        </div>
        <div className="about-image">
          <img src="/media/AWS02.jpeg" alt="Vusani Earl Mulaudzi" />
        </div>
      </section>

      <section className="projects" id="projects">
        <span className="section-label project-section-label">
          The Collection — Selected Works
        </span>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Link
              className="project-card"
              to={`/projects/${project.slug}`}
              onClick={(event) => navigateWithTransition(event, `/projects/${project.slug}`)}
              key={project.slug || index}
            >
              <div className="project-img-wrapper">
                <img
                  src={project.image ? resolveContentAssetUrl(project.image) : "/media/projects/default.svg"}
                  alt={`${project.title} project`}
                />
              </div>
              <div className={`project-info project-info-${(index % 4) + 1}`}>
                <div className="project-tags">{project.category} / {project.year}</div>
                <h3 className="project-title">{project.title}</h3>
              </div>
            </Link>
          ))}
        </div>
        <Link className="section-link section-link-light" to="/projects" onClick={(event) => navigateWithTransition(event, "/projects")}>
          View the full collection
        </Link>
      </section>

      <div className="split-section">
        <section className="blog" id="blog">
          <span className="section-label">Field Notes — Blog</span>
          {posts.length ? posts.map((post) => (
            <Link
              className="blog-item"
              to={`/blog/${post.slug}`}
              key={post.slug}
              onClick={(event) => navigateWithTransition(event, `/blog/${post.slug}`)}
            >
              <h3>{post.title}</h3>
              <span>{post.date}</span>
            </Link>
          )) : <p className="empty-copy">New field notes are coming soon.</p>}
          <Link className="section-link" to="/blog" onClick={(event) => navigateWithTransition(event, "/blog")}>
            Open the journal
          </Link>
        </section>

        <section className="partners" id="partners">
          <span className="section-label partners-section-label">
            Collaborators — Partners
          </span>
          <div className="partner-list">
            {partners.map((partner) => (
              <Link
                className="partner-box"
                to={`/partners#${slugify(partner.name)}`}
                onClick={(event) => navigateWithTransition(event, `/partners#${slugify(partner.name)}`)}
                key={partner.name}
              >
                {partner.name}
              </Link>
            ))}
          </div>
          <Link className="section-link section-link-light" to="/partners" onClick={(event) => navigateWithTransition(event, "/partners")}>
            View collaborators
          </Link>
        </section>
      </div>

      <section className="faq-contact" id="contact">
        <div className="faq-contact-grid">
          <div id="faq">
            <span className="section-label">Protocols — FAQ</span>
            <div className="faq-item">
              <h4>What is your typical turnaround?</h4>
              <p>
                Typical projects range from 4 to 12 weeks depending on complexity.
                I focus on depth and quality over speed.
              </p>
            </div>
            <div className="faq-item">
              <h4>What is your technology stack?</h4>
              <p>
                My current stack includes Node.js, JavaScript, React, SQL, and
                Supabase for speed and scalability.
              </p>
            </div>
          </div>
          <div>
            <span className="section-label">Connection — Contact</span>
            <p className="contact-copy">
              I&apos;m currently accepting new projects for Q4 2026.
            </p>
            <a href={`mailto:${content.profile.email}`} className="contact-trigger">
              LET&apos;S BUILD<br />THE NEXT.
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="oversized-wordmark">V.EARL</div>
        <div className="footer-meta">
          <div>© 2026 {content.profile.name}</div>
          <div>Built with precision &amp; purpose</div>
          <div>Johannesburg, South Africa</div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
