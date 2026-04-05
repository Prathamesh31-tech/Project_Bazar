import Navbar from "./Navbar";

function SiteLayout({ children }) {
  return (
    <div className="page-shell">
      <div className="ambient-glow ambient-one" />
      <div className="ambient-glow ambient-two" />
      <Navbar />
      <main className="site-main">{children}</main>
    </div>
  );
}

export default SiteLayout;
