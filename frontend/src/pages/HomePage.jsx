import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ContactPanel from "../components/ContactPanel";
import SiteLayout from "../components/SiteLayout";
import { fetchJson } from "../lib/api";

const projectUpdateStorageKey = "projectbazaar-projects-updated";
const projectUpdateEvent = "projectbazaar-projects-updated-event";

const categories = [
  "Portfolio Website",
  "College Level Project",
  "Business Website",
  "E-Commerce Project"
];

const stats = [
  { label: "Ready Projects", value: "20+" },
  { label: "Custom Builds", value: "Freelance Ready" },
  { label: "Contact", value: "WhatsApp Direct" }
];

const trustPoints = [
  {
    title: "Premium Presentation",
    text: "Every project is packaged like a real product with polished storytelling, clear value, and a strong visual first impression."
  },
  {
    title: "Client-Ready Sales Flow",
    text: "Visitors can explore, compare, view details, open demos, and contact you directly without confusion."
  },
  {
    title: "Built For Business",
    text: "The website balances freelance credibility, direct selling, and custom development lead generation in one place."
  }
];

const processSteps = [
  {
    number: "01",
    title: "Browse",
    text: "Clients explore categories like college projects, portfolio websites, business sites, and product-ready platforms."
  },
  {
    number: "02",
    title: "Review",
    text: "They open full project details, see features, tech stack, highlights, and live demo links before making contact."
  },
  {
    number: "03",
    title: "Convert",
    text: "Serious buyers can message on WhatsApp instantly or submit a custom project requirement through the website."
  }
];

const testimonials = [
  {
    name: "Startup Founder",
    quote: "This kind of presentation makes freelance work feel premium and trustworthy from the very first screen."
  },
  {
    name: "Local Business Client",
    quote: "The project cards and detail pages make it much easier to understand what is available and what can be customized."
  },
  {
    name: "Student Client",
    quote: "A clean project showcase with direct contact gives confidence that the developer is serious and professional."
  }
];

function HomePage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchJson("/api/projects");
        setProjects(data.projects || []);
      } catch (error) {
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();

    const handleRefresh = () => {
      loadProjects();
    };

    window.addEventListener("storage", handleRefresh);
    window.addEventListener("focus", handleRefresh);
    window.addEventListener(projectUpdateEvent, handleRefresh);

    return () => {
      window.removeEventListener("storage", handleRefresh);
      window.removeEventListener("focus", handleRefresh);
      window.removeEventListener(projectUpdateEvent, handleRefresh);
    };
  }, []);

  return (
    <SiteLayout>
      <section className="hero-shell" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="announcement-bar">Trusted setup for project selling, freelance leads, and direct WhatsApp conversion</div>
            <p className="eyebrow">PROFESSIONAL PROJECT MARKETPLACE</p>
            <h1>Sell your ready projects and get new freelance clients from one premium website.</h1>
            <p className="hero-text">
              A modern responsive portfolio platform for showcasing college projects, developer
              portfolios, business websites, and complete MERN stack solutions with direct enquiry
              and WhatsApp contact.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="/projects">
                Explore Projects
              </a>
              <a className="secondary-btn" href="/contact">
                Start A New Project
              </a>
            </div>

            <div className="stats-row">
              {stats.map((item) => (
                <article key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-panel">
            <p className="mini-label">Featured service mix</p>
            <div className="hero-panel-score">
              <strong>Top-level freelance storefront</strong>
              <span>Made to look premium on desktop and mobile.</span>
            </div>
            <div className="offer-stack">
              <article>
                <strong>Project Sales</strong>
                <span>Sell your already built portfolio, business, and academic projects.</span>
              </article>
              <article>
                <strong>Custom Development</strong>
                <span>Take new work directly from clients looking for fresh MERN solutions.</span>
              </article>
              <article>
                <strong>Client-Ready Presentation</strong>
                <span>Modern branding, clean navigation, and detail pages that build trust.</span>
              </article>
            </div>
            <div className="hero-panel-footer">
              <span>Focused categories</span>
              <strong>Portfolio, college, business, e-commerce</strong>
            </div>
          </div>
        </div>
      </section>

      <div className="content-shell">
        <section className="section-block elite-strip">
          <div className="elite-track">
            <span>Premium Portfolio Websites</span>
            <span>Business Websites</span>
            <span>College Projects</span>
            <span>Admin Dashboards</span>
            <span>MERN Applications</span>
          </div>
        </section>

        <section className="section-block" id="categories">
          <div className="section-title headline-band">
            <p className="eyebrow">SERVICE CATEGORIES</p>
            <h2>Designed for every type of client enquiry you want to attract.</h2>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <article key={category} className="category-card">
                <span className="category-dot" />
                <h3>{category}</h3>
                <p>Professionally presented with strong conversion-focused project storytelling.</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block">
          <div className="section-title headline-band">
            <p className="eyebrow">WHY THIS FEELS PREMIUM</p>
            <h2>Designed to make your freelance brand look established, reliable, and conversion-focused.</h2>
          </div>

          <div className="trust-grid">
            {trustPoints.map((item) => (
              <article key={item.title} className="trust-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block" id="projects">
          <div className="section-title headline-band">
            <p className="eyebrow">AVAILABLE PROJECTS</p>
            <h2>Click any project to view details, live demo, and payment-first delivery terms.</h2>
          </div>

          {loading ? (
            <div className="empty-state">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="empty-state">Projects will appear here after MongoDB data loads.</div>
          ) : (
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard key={project._id || project.slug} project={project} />
              ))}
            </div>
          )}
        </section>

        <section className="section-block">
          <div className="section-title headline-band">
            <p className="eyebrow">HOW CLIENTS MOVE</p>
            <h2>A simple flow that turns browsing visitors into serious enquiries.</h2>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => (
              <article key={step.number} className="process-card">
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block">
          <div className="section-title headline-band">
            <p className="eyebrow">TRUST SIGNALS</p>
            <h2>A professional website does more than show projects. It makes people believe in your work.</h2>
          </div>

          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article key={item.name} className="testimonial-card">
                <p>"{item.quote}"</p>
                <strong>{item.name}</strong>
              </article>
            ))}
          </div>
        </section>

        <ContactPanel />

        <section className="section-block">
          <div className="cta-banner">
            <div>
              <p className="eyebrow">READY TO CLOSE MORE CLIENTS</p>
              <h2>Use this website as your premium digital showroom for selling projects with payment-first delivery.</h2>
            </div>
            <a href="https://wa.me/919325293274" target="_blank" rel="noreferrer">
              Contact On WhatsApp
            </a>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}

export default HomePage;
