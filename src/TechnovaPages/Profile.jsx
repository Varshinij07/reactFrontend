
import React from "react";
import { Link } from "react-router-dom";

function Profile() {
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
            <h1>Your profile.</h1>
            <p>Manage your personal details and account preferences.</p>
          </div>
        </section>

        <section className="page-visual container" aria-label="Your account, at a glance">
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/workspace.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Your account, at a glance</h2>
            <p>Manage your details, saved items and order history.</p>
          </div>
        </section>

        <section className="content">
          <div className="container grid-3">
            <div className="panel">
              <p className="eyebrow">Account</p>
              <h3>Personal information</h3>
              <p>Name: Demo Customer</p>
              <p>Email: customer@example.com</p>
              <p>Phone: Not added</p>
              <Link className="text-link" to="/login">
                Sign out
              </Link>
            </div>

            <div className="panel">
              <p className="eyebrow">Orders</p>
              <h3>Purchase history</h3>
              <p>View your recent orders and delivery updates.</p>
              <Link className="text-link" to="/order-tracking">
                Track an order
              </Link>
            </div>

            <div className="panel">
              <p className="eyebrow">Saved items</p>
              <h3>Your wishlist</h3>
              <p>Keep the products you love in one place.</p>
              <Link className="text-link" to="/wishlist">
                View wishlist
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

export default Profile;
