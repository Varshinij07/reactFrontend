
import React from "react";
import { Link } from "react-router-dom";

function Contact() {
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
              <li><Link className="active" to="/contact">Contact</Link></li>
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
            <h1>We’re here to help.</h1>
            <p>
              Have a question about a product or an order? Send us a message.
            </p>
          </div>
        </section>

        <section
          className="page-visual container"
          aria-label="Here when you need a hand"
        >
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/support.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Here when you need a hand</h2>
            <p>
              Our support experience is designed to make questions feel simple.
            </p>
          </div>
        </section>

        <section className="content">
          <div className="container grid-3">
            <div className="info-card">
              <h3>Customer support</h3>
              <p>
                For product and order questions, use the contact form and our
                team will get back to you.
              </p>
            </div>

            <div className="info-card">
              <h3>Store information</h3>
              <p>
                TECHNOVA is an academic e-commerce website prototype. Contact
                details can be added by your project team.
              </p>
            </div>

            <div className="info-card">
              <h3>Support hours</h3>
              <p>
                Monday – Saturday
                <br />
                9:00 AM – 6:00 PM
              </p>
            </div>
          </div>

          <div className="container content">
            <div className="form-layout">
              <form className="form-card">
                <h2>Send a message</h2>
                <p>Fill in the details below.</p>

                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="How can we help?"
                  />
                </div>

                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    placeholder="Write your message..."
                    required
                  />
                </div>

                <button className="btn" type="button">
                  Submit message
                </button>

                <p className="form-note">
                  Demo form for the website prototype.
                </p>
              </form>
            </div>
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

export default Contact;
