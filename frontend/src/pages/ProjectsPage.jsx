import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import SiteLayout from "../components/SiteLayout";
import { fetchJson } from "../lib/api";

const projectUpdateStorageKey = "projectbazaar-projects-updated";
const projectUpdateEvent = "projectbazaar-projects-updated-event";

function ProjectsPage() {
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
      if (localStorage.getItem(projectUpdateStorageKey)) {
        loadProjects();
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
  }, []);

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="headline-band">
          <p className="eyebrow">PROJECT CATALOG</p>
          <h1>Explore ready-made projects built to sell, customize, and deliver professionally.</h1>
          <p className="hero-text wide-copy">
            Browse business websites, college-level systems, portfolio websites, and scalable MERN
            applications. Full source code access is delivered only after payment confirmation.
          </p>
        </div>
      </section>

      <section className="section-block full-width-block">
        {loading ? (
          <div className="empty-state">Loading projects...</div>
        ) : (
          <div className="project-grid full-grid">
            {projects.map((project) => (
              <ProjectCard key={project._id || project.slug} project={project} />
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}

export default ProjectsPage;
