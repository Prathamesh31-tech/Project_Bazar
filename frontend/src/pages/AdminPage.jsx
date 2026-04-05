import { useEffect, useMemo, useState } from "react";
import { fetchJson } from "../lib/api";

const adminStorageKey = "projectbazaar-admin-auth";
const projectUpdateStorageKey = "projectbazaar-projects-updated";
const projectUpdateEvent = "projectbazaar-projects-updated-event";

const emptyProject = {
  title: "",
  category: "",
  audience: "",
  price: "",
  shortDescription: "",
  fullDescription: "",
  coverImage: "",
  liveDemoUrl: "",
  githubUrl: "",
  status: "",
  featured: false,
  techStack: "",
  highlights: ""
};

function AdminPage() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [token, setToken] = useState("");
  const [dashboard, setDashboard] = useState({ projects: [], enquiries: [] });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [formData, setFormData] = useState(emptyProject);
  const [editingId, setEditingId] = useState("");

  useEffect(() => {
    localStorage.removeItem(adminStorageKey);
    const stored = sessionStorage.getItem(adminStorageKey);
    if (stored) {
      setToken(stored);
    }
  }, []);

  const authHeaders = useMemo(
    () => ({
      Authorization: `Bearer ${token}`
    }),
    [token]
  );

  const activityFeed = useMemo(() => {
    const projectActivity = dashboard.projects.map((project) => ({
      id: project._id,
      label:
        new Date(project.createdAt).getTime() === new Date(project.updatedAt).getTime()
          ? `New project added: ${project.title}`
          : `Project updated: ${project.title}`,
      stamp: project.updatedAt || project.createdAt
    }));

    const enquiryActivity = dashboard.enquiries.map((enquiry) => ({
      id: enquiry._id,
      label: `New enquiry from ${enquiry.name}`,
      stamp: enquiry.createdAt
    }));

    return [...projectActivity, ...enquiryActivity]
      .sort((a, b) => new Date(b.stamp) - new Date(a.stamp))
      .slice(0, 6);
  }, [dashboard]);

  const broadcastProjectUpdate = () => {
    const timestamp = Date.now().toString();
    localStorage.setItem(projectUpdateStorageKey, timestamp);
    window.dispatchEvent(new CustomEvent(projectUpdateEvent, { detail: timestamp }));
  };

  const loadDashboard = async (authToken = token) => {
    if (!authToken) {
      return;
    }

    setLoading(true);
    try {
      const data = await fetchJson("/api/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });
      setDashboard({
        projects: data.projects || [],
        enquiries: data.enquiries || []
      });
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, [token]);

  const handleCredentialChange = (event) => {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setStatus("");

    try {
      const data = await fetchJson("/api/admin/login", {
        method: "POST",
        body: JSON.stringify(credentials)
      });
      setToken(data.token);
      sessionStorage.setItem(adminStorageKey, data.token);
      setCredentials({ email: "", password: "" });
      setStatus("Admin login successful.");
      await loadDashboard(data.token);
    } catch (error) {
      setStatus(error.message);
    }
  };

  const handleProjectChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const resetForm = () => {
    setFormData(emptyProject);
    setEditingId("");
  };

  const handleProjectSubmit = async (event) => {
    event.preventDefault();
    setStatus("");

    const payload = {
      ...formData,
      techStack: formData.techStack,
      highlights: formData.highlights
    };

    try {
      if (editingId) {
        await fetchJson(`/api/admin/projects/${editingId}`, {
          method: "PUT",
          headers: authHeaders,
          body: JSON.stringify(payload)
        });
        setStatus("Project updated successfully.");
      } else {
        await fetchJson("/api/admin/projects", {
          method: "POST",
          headers: authHeaders,
          body: JSON.stringify(payload)
        });
        setStatus("Project created successfully.");
      }

      broadcastProjectUpdate();
      resetForm();
      await loadDashboard();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const startEdit = (project) => {
    setEditingId(project._id);
    setFormData({
      title: project.title || "",
      category: project.category || "",
      audience: project.audience || "",
      price: project.price || "",
      shortDescription: project.shortDescription || "",
      fullDescription: project.fullDescription || "",
      coverImage: project.coverImage || "",
      liveDemoUrl: project.liveDemoUrl || "",
      githubUrl: project.githubUrl || "",
      status: project.status || "",
      featured: Boolean(project.featured),
      techStack: Array.isArray(project.techStack) ? project.techStack.join(", ") : "",
      highlights: Array.isArray(project.highlights) ? project.highlights.join(", ") : ""
    });

    const target = document.getElementById("project-editor");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const deleteProject = async (id) => {
    try {
      await fetchJson(`/api/admin/projects/${id}`, {
        method: "DELETE",
        headers: authHeaders
      });
      setStatus("Project deleted successfully.");
      if (editingId === id) {
        resetForm();
      }
      broadcastProjectUpdate();
      await loadDashboard();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(adminStorageKey);
    sessionStorage.removeItem(adminStorageKey);
    setToken("");
    setDashboard({ projects: [], enquiries: [] });
    resetForm();
    setStatus("Logged out.");
  };

  if (!token) {
    return (
      <div className="admin-auth-shell">
        <div className="admin-auth-card">
          <p className="eyebrow">PROJECTBAZAAR ADMIN</p>
          <h1>Secure admin access for managing projects, updates, and client enquiries.</h1>
          <p className="hero-text wide-copy">
            Login first to open your private control panel. Public website navigation is hidden here
            so the admin experience stays focused and professional.
          </p>
          <form className="admin-form" onSubmit={handleLogin}>
            <input
              name="email"
              type="email"
              placeholder="Admin email"
              value={credentials.email}
              onChange={handleCredentialChange}
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Admin password"
              value={credentials.password}
              onChange={handleCredentialChange}
              required
            />
            <button type="submit">Login To Admin Panel</button>
          </form>
          {status ? <p className="status-text">{status}</p> : null}
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <p className="eyebrow">CONTROL CENTER</p>
          <h3>ProjectBazaar Admin</h3>
          <span>Manage projects, updates, and client messages from one place.</span>
        </div>

        <nav className="admin-sidebar-nav">
          <a href="#dashboard">Dashboard</a>
          <a href="#project-editor">{editingId ? "Edit Project" : "Add New Project"}</a>
          <a href="#all-projects">All Projects</a>
          <a href="#enquiries">Enquiries</a>
        </nav>

        <div className="admin-sidebar-summary">
          <article>
            <strong>{dashboard.projects.length}</strong>
            <span>Total Projects</span>
          </article>
          <article>
            <strong>{dashboard.enquiries.length}</strong>
            <span>Client Enquiries</span>
          </article>
        </div>

        <button className="secondary-btn admin-logout" type="button" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <section className="admin-hero" id="dashboard">
          <p className="eyebrow">ADMIN DASHBOARD</p>
          <h1>Manage your portfolio business with a clean, modern, and responsive admin workspace.</h1>
          <p className="hero-text wide-copy">
            Track how many projects you have, what was recently updated, which project is newly
            added, and which client enquiries have arrived in your inbox.
          </p>
          {status ? <p className="status-text admin-status">{status}</p> : null}
        </section>

        <section className="admin-overview-grid">
          <article className="admin-stat-card">
            <small>Total Projects</small>
            <strong>{dashboard.projects.length}</strong>
            <span>All live project entries connected to your public website.</span>
          </article>
          <article className="admin-stat-card">
            <small>Featured Projects</small>
            <strong>{dashboard.projects.filter((project) => project.featured).length}</strong>
            <span>Highlighted projects that are marked as featured right now.</span>
          </article>
          <article className="admin-stat-card">
            <small>Client Enquiries</small>
            <strong>{dashboard.enquiries.length}</strong>
            <span>Messages stored in MongoDB and ready for review.</span>
          </article>
        </section>

        <section className="admin-section-card">
          <div className="admin-section-head">
            <div>
              <p className="eyebrow">RECENT ACTIVITY</p>
              <h2>See what changed recently in your portfolio system.</h2>
            </div>
          </div>
          {loading ? (
            <div className="empty-state">Loading admin data...</div>
          ) : (
            <div className="admin-activity-list">
              {activityFeed.length === 0 ? (
                <div className="empty-state">No recent activity yet.</div>
              ) : (
                activityFeed.map((item) => (
                  <article key={item.id} className="admin-activity-item">
                    <strong>{item.label}</strong>
                    <span>{new Date(item.stamp).toLocaleString()}</span>
                  </article>
                ))
              )}
            </div>
          )}
        </section>

        <section className="admin-section-card" id="project-editor">
          <div className="admin-section-head">
            <div>
              <p className="eyebrow">{editingId ? "EDIT PROJECT" : "ADD NEW PROJECT"}</p>
              <h2>{editingId ? "Update project details from the admin panel." : "Create a new project entry for the public site."}</h2>
            </div>
            {editingId ? (
              <button className="text-btn" type="button" onClick={resetForm}>
                Cancel Edit
              </button>
            ) : null}
          </div>

          <form className="admin-form project-admin-form" onSubmit={handleProjectSubmit}>
            <input name="title" placeholder="Project title" value={formData.title} onChange={handleProjectChange} required />
            <input name="category" placeholder="Category" value={formData.category} onChange={handleProjectChange} required />
            <input name="audience" placeholder="Audience" value={formData.audience} onChange={handleProjectChange} required />
            <input name="price" placeholder="Price" value={formData.price} onChange={handleProjectChange} required />
            <input
              name="shortDescription"
              placeholder="Short description"
              value={formData.shortDescription}
              onChange={handleProjectChange}
              required
            />
            <textarea
              name="fullDescription"
              rows="5"
              placeholder="Full description"
              value={formData.fullDescription}
              onChange={handleProjectChange}
              required
            />
            <input name="coverImage" placeholder="Cover image URL" value={formData.coverImage} onChange={handleProjectChange} required />
            <input name="liveDemoUrl" placeholder="Live demo URL" value={formData.liveDemoUrl} onChange={handleProjectChange} required />
            <input name="githubUrl" placeholder="Delivery note or repo reference" value={formData.githubUrl} onChange={handleProjectChange} />
            <input name="status" placeholder="Status" value={formData.status} onChange={handleProjectChange} required />
            <input
              name="techStack"
              placeholder="Tech stack, comma separated"
              value={formData.techStack}
              onChange={handleProjectChange}
            />
            <input
              name="highlights"
              placeholder="Highlights, comma separated"
              value={formData.highlights}
              onChange={handleProjectChange}
            />
            <label className="checkbox-row">
              <input
                name="featured"
                type="checkbox"
                checked={formData.featured}
                onChange={handleProjectChange}
              />
              Featured project
            </label>
            <button type="submit">{editingId ? "Save Project Changes" : "Add Project"}</button>
          </form>
        </section>

        <section className="admin-section-card" id="all-projects">
          <div className="admin-section-head">
            <div>
              <p className="eyebrow">ALL PROJECTS</p>
              <h2>Edit or delete any project from your live catalog.</h2>
            </div>
          </div>
          <div className="admin-list">
            {dashboard.projects.map((project) => (
              <article key={project._id} className="admin-project-row">
                <div className="admin-project-copy">
                  <strong>{project.title}</strong>
                  <p>{project.category}</p>
                  <p>{project.price}</p>
                  <p>{project.shortDescription}</p>
                  <span>Last updated: {new Date(project.updatedAt || project.createdAt).toLocaleString()}</span>
                </div>
                <div className="admin-card-actions">
                  <button className="text-btn" type="button" onClick={() => startEdit(project)}>
                    Edit
                  </button>
                  <button className="danger-btn" type="button" onClick={() => deleteProject(project._id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="admin-section-card" id="enquiries">
          <div className="admin-section-head">
            <div>
              <p className="eyebrow">ENQUIRIES</p>
              <h2>Client messages saved to the admin inbox.</h2>
            </div>
          </div>
          <div className="admin-list">
            {dashboard.enquiries.length === 0 ? (
              <div className="empty-state">No enquiries yet.</div>
            ) : (
              dashboard.enquiries.map((enquiry) => (
                <article key={enquiry._id} className="admin-project-row enquiry-item">
                  <div className="admin-project-copy">
                    <strong>{enquiry.name}</strong>
                    <p>{enquiry.email}</p>
                    <p>{enquiry.projectType}</p>
                    <p>Budget: {enquiry.budget || "Not specified"}</p>
                  </div>
                  <div className="admin-enquiry-message">
                    <p>{enquiry.message}</p>
                    <span>{new Date(enquiry.createdAt).toLocaleString()}</span>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminPage;
