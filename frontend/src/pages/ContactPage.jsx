import ContactPanel from "../components/ContactPanel";
import SiteLayout from "../components/SiteLayout";

function ContactPage() {
  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="headline-band">
          <p className="eyebrow">CONTACT</p>
          <h1>Send project requirements directly to the admin panel for review, pricing, and response.</h1>
          <p className="hero-text wide-copy">
            If a buyer wants a ready project, custom changes, or a completely new software idea, the
            enquiry is first saved in the database and then reviewed from the admin dashboard.
          </p>
        </div>
      </section>

      <ContactPanel />
    </SiteLayout>
  );
}

export default ContactPage;
