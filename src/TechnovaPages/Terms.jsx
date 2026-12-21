
import React from "react";
import { Link } from "react-router-dom";

function Terms() {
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
            <h1>Terms & conditions.</h1>
            <p>Please review the basic terms for using this website prototype.</p>
          </div>
        </section>

        <section className="page-visual container" aria-label="Simple and transparent">
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/store.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Simple and transparent</h2>
            <p>The basic terms for using the TECHNOVA website prototype.</p>
          </div>
        </section>

        <section className="content">
          <div className="container panel">
            <h2>1. Website purpose</h2>
            <p>
              TECHNOVA is an educational e-commerce website prototype created
              to demonstrate common online shopping pages and user flows.
            </p>

            <h2>2. Product information</h2>
            <p>
              Product names, descriptions, prices and availability are sample
              content and may not represent current market information.
            </p>

            <h2>3. Orders and payments</h2>
            <p>
              Forms and checkout interactions are illustrative. This website
              does not process real orders or payments.
            </p>

            <h2>4. Acceptable use</h2>
            <p>
              Users should use the website responsibly and should not attempt
              to disrupt its operation.
            </p>

            <h2>5. Changes</h2>
            <p>
              These terms may be updated as the academic project develops.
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
                Thoughtfully selected technology for a simpler, smarter everyday life.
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
              {" · "}
              <Link to="/terms">Terms & conditions</Link>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Terms;
