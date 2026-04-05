import { useState } from "react";
import { fetchJson } from "../lib/api";

const initialForm = {
  name: "",
  email: "",
  projectType: "Custom Business Website",
  budget: "",
  message: ""
};

function ContactPanel() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const data = await fetchJson("/api/contact", {
        method: "POST",
        body: JSON.stringify(formData)
      });

      setStatus(data.message);
      setFormData(initialForm);
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <section className="contact-section section-block" id="contact">
      <div className="section-title headline-band">
        <p className="eyebrow">CONTACT FOR NEW WORK</p>
        <h2>Need a new project? Send your detailed requirement and save it directly to the admin inbox.</h2>
      </div>

      <div className="contact-layout">
        <div className="contact-copy">
          <p className="contact-kicker">Admin-managed enquiry inbox</p>
          <h3>Send your requirement and it will be stored securely in the admin panel first.</h3>
          <p>
            Every enquiry is saved to the database so you can review client details, budget, and
            project scope properly from the admin dashboard before responding.
          </p>
          <div className="contact-lines">
            <p>Storage: MongoDB enquiry inbox</p>
            <p>Review: Admin dashboard access</p>
            <p>Use Case: New websites, dashboards, college projects, business platforms</p>
          </div>
          <div className="admin-note-card">
            <strong>Admin Workflow</strong>
            <p>Client messages no longer need to go directly to WhatsApp first.</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Client name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Client email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <select name="projectType" value={formData.projectType} onChange={handleChange}>
            <option>Custom Business Website</option>
            <option>College Level Project</option>
            <option>Portfolio Website</option>
            <option>Buy Existing Project</option>
          </select>
          <input
            name="budget"
            placeholder="Budget range"
            value={formData.budget}
            onChange={handleChange}
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Tell me your project idea..."
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Save Enquiry To Admin</button>
          {status ? <p className="status-text">{status}</p> : null}
        </form>
      </div>
    </section>
  );
}

export default ContactPanel;
