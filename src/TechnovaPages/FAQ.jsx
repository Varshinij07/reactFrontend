
import React from "react";
import { Link } from "react-router-dom";

function FAQ() {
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
              <li><Link className="active" to="/faq">FAQ</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">TECHNOVA / STORE</p>
            <h1>Frequently asked questions.</h1>
            <p>Quick answers to common questions about shopping with TECHNOVA.</p>
          </div>
        </section>

        <section className="page-visual container" aria-label="A little help goes a long way">
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/devices.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>A little help goes a long way</h2>
            <p>Find quick answers about products, orders and the website.</p>
          </div>
        </section>

        <section className="content">
          <div className="container grid-3">
            <div className="info-card">
              <h3>How do I place an order?</h3>
              <p>
                Browse products, open a product page, add it to your cart and
                continue to checkout.
              </p>
            </div>

            <div className="info-card">
              <h3>Can I track my order?</h3>
              <p>
                Yes. Open the Order Tracking page and enter your order number
                and email address.
              </p>
            </div>

            <div className="info-card">
              <h3>Can I change my order?</h3>
              <p>
                For this prototype, order actions are illustrative and are not
                connected to a live store system.
              </p>
            </div>

            <div className="info-card">
              <h3>What payment methods are available?</h3>
              <p>
                The checkout page demonstrates a sample cash-on-delivery option.
              </p>
            </div>

            <div className="info-card">
              <h3>How can I contact support?</h3>
              <p>
                Visit the Contact Us page and send a message through the sample
                form.
              </p>
            </div>

            <div className="info-card">
              <h3>Is TECHNOVA a real store?</h3>
              <p>
                TECHNOVA is an academic e-commerce website prototype.
              </p>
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

export default FAQ;
