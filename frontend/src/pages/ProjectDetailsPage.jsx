import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SiteLayout from "../components/SiteLayout";
import { fetchJson } from "../lib/api";

const projectUpdateStorageKey = "projectbazaar-projects-updated";
const projectUpdateEvent = "projectbazaar-projects-updated-event";

function ProjectDetailsPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const whatsappMessage = project
    ? `https://wa.me/919325293274?text=${encodeURIComponent(
        `Hello, I am interested in the project "${project.title}". Please share details.`
      )}`
    : "https://wa.me/919325293274";

  useEffect(() => {
    const loadProject = async () => {
      try {
        const data = await fetchJson(`/api/projects/${slug}`);
        setProject(data.project);
      } catch (error) {
        setProject(null);
      } finally {
        setLoading(false);
      }
    };

    loadProject();

    const handleRefresh = () => {
      if (localStorage.getItem(projectUpdateStorageKey)) {
        loadProject();
      }
    };

    window.addEventListener("storage", handleRefresh);
    window.addEventListener("focus", handleRefresh);
    window.addEventListener(projectUpdateEvent, handleRefresh);

    return () => {
      window.removeEventListener("storage", handleRefresh);
      window.removeEventListener("focus", handleRefresh);
      window.removeEventListener(projectUpdateEvent, handleRefresh);
    };
  }, [slug]);

  if (loading) {
    return (
      <SiteLayout>
        <div className="details-shell">Loading project details...</div>
      </SiteLayout>
    );
  }

  if (!project) {
    return (
      <SiteLayout>
        <div className="details-shell">
          <p>Project not found.</p>
          <Link to="/">Back to home</Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="details-shell">
      <div className="details-card">
        <Link className="back-link" to="/projects">
          Back To Projects
        </Link>

        <div className="details-hero">
          <img src={project.coverImage} alt={project.title} className="details-image" />
          <div className="details-copy">
            <p className="eyebrow">{project.category}</p>
            <h1>{project.title}</h1>
            <p className="details-description">{project.fullDescription}</p>
            <div className="details-points">
              <span>Audience: {project.audience}</span>
              <span>Status: {project.status}</span>
              <span>Price: {project.price}</span>
            </div>
            <div className="details-actions">
              <a href={project.liveDemoUrl} target="_blank" rel="noreferrer">
                Live Demo
              </a>
              <a href={whatsappMessage} target="_blank" rel="noreferrer">
                Buy Project Access
              </a>
            </div>
          </div>
        </div>

        <div className="details-sections">
          <section>
            <h3>Tech Stack</h3>
            <div className="tech-list">
              {project.techStack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>

          <section>
            <h3>Project Highlights</h3>
            <div className="highlight-list">
              {project.highlights.map((item) => (
                <article key={item}>{item}</article>
              ))}
            </div>
          </section>

          <section>
            <h3>Code Access Policy</h3>
            <div className="access-policy-card">
              <p>
                Source code is not shown publicly on the website. Full project files, setup
                package, and delivery assets are shared only after payment confirmation.
              </p>
              <div className="details-actions">
                <a href={whatsappMessage} target="_blank" rel="noreferrer">
                  Request Payment Details
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
      </div>
    </SiteLayout>
  );
}

export default ProjectDetailsPage;
