
import React from "react";
import { Link } from "react-router-dom";

function OrderTracking() {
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
            <h1>Track your order.</h1>
            <p>Check the latest status of your TECHNOVA order.</p>
          </div>
        </section>

        <section
          className="page-visual container"
          aria-label="Stay in the loop"
        >
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/workspace.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Stay in the loop</h2>
            <p>Follow the progress of your order from one place.</p>
          </div>
        </section>

        <section className="content">
          <div className="container form-layout">
            <form className="form-card">
              <h2>Order lookup</h2>
              <p>Enter your order number and email address.</p>

              <div className="field">
                <label htmlFor="orderNumber">Order number</label>
                <input
                  id="orderNumber"
                  type="text"
                  placeholder="Example: TN-2026-001"
                />
              </div>

              <div className="field">
                <label htmlFor="trackingEmail">Email address</label>
                <input
                  id="trackingEmail"
                  type="email"
                  placeholder="you@example.com"
                />
              </div>

              <button type="button" className="btn">
                Track order
              </button>
            </form>

            <div className="steps">
              <div className="step">
                <span className="step-number">01</span>
                <h3>Order placed</h3>
                <p>Your order details are received.</p>
              </div>

              <div className="step">
                <span className="step-number">02</span>
                <h3>Processing</h3>
                <p>Your items are being prepared.</p>
              </div>

              <div className="step">
                <span className="step-number">03</span>
                <h3>Delivered</h3>
                <p>Your package reaches you.</p>
              </div>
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

export default OrderTracking;
