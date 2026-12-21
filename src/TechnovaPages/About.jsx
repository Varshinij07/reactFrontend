
import React from "react";
import { Link } from "react-router-dom";

function About() {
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
              <li><Link className="active" to="/about">About</Link></li>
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
            <h1>Technology with purpose.</h1>
            <p>
              We believe great technology should feel intuitive, useful and
              thoughtfully designed.
            </p>
          </div>
        </section>

        <section
          className="page-visual container"
          aria-label="A closer look at the TECHNOVA experience"
        >
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/store.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>A closer look at the TECHNOVA experience</h2>
            <p>
              A considered collection of devices in a clean, modern space.
            </p>
          </div>
        </section>

        <section className="content">
          <div className="container grid-3">
            <div className="info-card">
              <p className="eyebrow">01 / Our idea</p>
              <h2>
                Less clutter.
                <br />
                More clarity.
              </h2>
              <p>
                TECHNOVA is a concept gadget store built around a simple idea:
                make discovering useful technology easier.
              </p>
            </div>

            <div className="info-card">
              <p className="eyebrow">02 / Our focus</p>
              <h3>Thoughtful selection</h3>
              <p>
                We showcase devices across smartphones, laptops, audio and
                wearables, with clear product information and a clean shopping
                experience.
              </p>
            </div>

            <div className="info-card">
              <p className="eyebrow">03 / Our promise</p>
              <h3>A simpler experience</h3>
              <p>
                From browsing to checkout, our goal is to keep the experience
                straightforward, consistent and customer-friendly.
              </p>
            </div>
          </div>
        </section>

        <section className="dark-band">
          <div className="container">
            <h2>Designed around what matters.</h2>
            <p>
              Useful features, reliable everyday performance and design that
              earns its place.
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

export default About;
