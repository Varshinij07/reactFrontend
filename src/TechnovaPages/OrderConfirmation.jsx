
import React from "react";
import { Link } from "react-router-dom";

function OrderConfirmation() {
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
            <h1>Thank you for your order.</h1>
            <p>Your demo order has been placed successfully.</p>
          </div>
        </section>

        <section
          className="page-visual container"
          aria-label="Thanks for choosing TECHNOVA"
        >
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/store.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Thanks for choosing TECHNOVA</h2>
            <p>Your demo order summary is ready.</p>
          </div>
        </section>

        <section className="content">
          <div className="container">
            <div className="empty-state">
              <span className="tag">ORDER CONFIRMED</span>

              <h2 style={{ marginTop: "18px" }}>
                Your order is on its way.
              </h2>

              <p>
                Order number: <strong>TN-2026-001</strong>
              </p>

              <p>
                We’ve prepared a sample confirmation page for the TECHNOVA
                shopping flow.
              </p>

              <Link className="btn" to="/order-tracking">
                Track order
              </Link>

              <Link className="btn light" to="/">
                Back to home
              </Link>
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

export default OrderConfirmation;
