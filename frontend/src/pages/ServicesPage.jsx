import SiteLayout from "../components/SiteLayout";

const services = [
  {
    title: "Business Websites",
    text: "Professional websites for local businesses, agencies, service companies, and startups."
  },
  {
    title: "Portfolio Websites",
    text: "Modern portfolio sites for freelancers, developers, designers, and creators."
  },
  {
    title: "College Level Projects",
    text: "Polished academic project systems with dashboards, role-based flows, and presentation-ready UI."
  },
  {
    title: "Custom MERN Development",
    text: "If a client needs a new idea, they can contact you directly for a custom full-stack build."
  }
];

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="headline-band">
          <p className="eyebrow">SERVICES</p>
          <h1>Everything is structured to support direct project sales and custom client work.</h1>
          <p className="hero-text wide-copy">
            This website is positioned like a premium digital showroom so clients can understand what
            you sell, what you can build, and how to contact you quickly.
          </p>
        </div>
      </section>

      <section className="section-block full-width-block">
        <div className="service-page-grid">
          {services.map((service) => (
            <article key={service.title} className="service-page-card">
              <p className="eyebrow">SERVICE</p>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

export default ServicesPage;
