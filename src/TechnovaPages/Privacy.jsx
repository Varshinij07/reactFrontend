
import React from "react";
import { Link } from "react-router-dom";

function Privacy() {
  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <Link className="logo" to="/">
            TECHNO<span>VA</span>
          </Link>

          <nav>
            <ul className="nav-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">TECHNOVA / STORE</p>
            <h1>Privacy policy.</h1>
            <p>
              A clear explanation of how this website prototype handles
              information.
            </p>
          </div>
        </section>

        <section className="page-visual container" aria-label="Your information matters">
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/devices.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Your information matters</h2>
            <p>A clear and thoughtful approach to privacy.</p>
          </div>
        </section>

        <section className="content">
          <div className="container panel">
            <h2>1. About this policy</h2>
            <p>
              TECHNOVA is an academic front-end website prototype. It is
              designed to demonstrate an e-commerce experience.
            </p>

            <h2>2. Information entered</h2>
            <p>
              Forms on this prototype are visual demonstrations. They are
              not connected to a live customer database or payment gateway.
            </p>

            <h2>3. Cookies and tracking</h2>
            <p>
              This static version does not intentionally use analytics or
              advertising trackers.
            </p>

            <h2>4. Third-party services</h2>
            <p>
              Google Fonts may be requested by the browser to display the
              selected typeface.
            </p>

            <h2>5. Contact</h2>
            <p>
              For project-related questions, use the Contact Us page.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link className="logo" to="/">
                TECHNO<span>VA</span>
              </Link>
              <p style={{ marginTop: "14px", maxWidth: "280px" }}>
                Thoughtfully selected technology for a simpler, smarter
                everyday life.
              </p>
            </div>

            <div>
              <h3>Explore</h3>
              <ul className="footer-links">
                <li><Link to="/products">All products</Link></li>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3>Customer care</h3>
              <ul className="footer-links">
                <li><Link to="/faq">FAQs</Link></li>
                <li><Link to="/order-tracking">Track order</Link></li>
                <li><Link to="/terms">Terms</Link></li>
              </ul>
            </div>

            <div>
              <h3>Your account</h3>
              <ul className="footer-links">
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/profile">My profile</Link></li>
                <li><Link to="/wishlist">Wishlist</Link></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 TECHNOVA. All rights reserved.</span>
            <span>
              <Link to="/privacy">Privacy policy</Link>
              {" "} · {" "}
              <Link to="/terms">Terms &amp; conditions</Link>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Privacy;
