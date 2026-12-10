import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useContent } from "../content-store";
import "../styles/partners.css";

const slugify = (value) =>
  value
    ?.toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "";

const PartnersPage = () => {
  const location = useLocation();
  const { content } = useContent();
  const [vortex, neon] = content.partners;
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    const cards = document.querySelectorAll(".partner-spotlight-card");

    const handleSpotlight = (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const spotlight = event.currentTarget.querySelector(".spotlight-gradient");
      if (spotlight) {
        spotlight.style.left = `${x}px`;
        spotlight.style.top = `${y}px`;
      }
    };

    cards.forEach((card) => {
      card.addEventListener("mousemove", handleSpotlight);
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      card.style.transition = "all 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card) => {
      observer.observe(card);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("mousemove", handleSpotlight);
      });
      observer.disconnect();
    };
  }, [content.partners, location.hash]);

  return (
    <>
      <Navbar
        brand={content.profile.shortName}
        brandHref="/"
        activeLabel="Partners"
        links={[
          { label: "About me", href: "/about" },
          { label: "Projects", href: "/projects" },
          { label: "Blog", href: "/blog" },
          { label: "Partners", href: "/partners" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <main className="partners-main">
        <header className="partners-header">
          <p>Strategic Ecosystem</p>
          <h1>COLLABORATING AT THE EDGE OF PRECISION.</h1>
          <p>
            Architecture, infrastructure, and design engineering. We partner with firms that share
            our obsession with technical excellence and aesthetic rigor.
          </p>
        </header>

        <div className="bento-grid">
          {vortex && <div id={slugify(vortex.name)} className="col-span-12 col-md-8 partner-spotlight-card group">
            <div className="spotlight-gradient" />
            <div className="partner-card-content">
              <div className="partner-card-head">
                <div>
                  <span>PARTNER_01</span>
                  <h2>{vortex.name}</h2>
                </div>
                <div className="partner-icon-box">
                  <span className="material-symbols-outlined">filter_vintage</span>
                </div>
              </div>

              <div className="partner-two-col">
                <div className="partner-copy-block">
                  <p>
                    {vortex.description}
                  </p>
                </div>
                <div className="partner-link-right">
                  {vortex.caseStudyUrl ? (
                    <Link to={vortex.caseStudyUrl}>
                      VIEW CASE STUDY <span className="material-symbols-outlined">north_east</span>
                    </Link>
                  ) : (
                    <Link to="/contact">CONTACT ABOUT THIS PARTNER</Link>
                  )}
                </div>
              </div>
            </div>
          </div>}

          {neon && <div id={slugify(neon.name)} className="col-span-12 col-md-4 partner-spotlight-card group">
            <div className="spotlight-gradient" />
            <div className="partner-card-content">
              <div className="partner-card-head compact">
                <div>
                  <span>PARTNER_02</span>
                  <h2>{neon.name}</h2>
                </div>
                <span className="material-symbols-outlined icon-lg">lightbulb</span>
              </div>
              <p className="grow-copy">
                {neon.description}
              </p>
              <div className="partner-bottom-link">
                {neon.caseStudyUrl ? (
                  <Link to={neon.caseStudyUrl}>VIEW CASE STUDY</Link>
                ) : neon.websiteUrl ? (
                  <a href={neon.websiteUrl} target="_blank" rel="noreferrer">VISIT WEBSITE</a>
                ) : (
                  <Link to="/contact">CONTACT {neon.name}</Link>
                )}
              </div>
            </div>
          </div>}

        </div>

        <section className="partners-table-section">
          <h3>ECOSYSTEM_DATA</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>PARTNER_ID</th>
                  <th>FOCUS</th>
                  <th>LINK</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {content.partners.map((partner, index) => <tr key={`${partner.name}-${index}`}>
                  <td>{String(index + 1).padStart(2, "0")} ({partner.name})</td>
                  <td>{partner.description}</td>
                  <td>{partner.websiteUrl || "Not configured"}</td>
                  <td><span className="status-dot" /> COLLABORATING</td>
                </tr>)}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer brand="VUSANI EARL" copyright="© 2026 Vusani Earl Mulaudzi. Built with precision." />
    </>
  );
};

export default PartnersPage;
