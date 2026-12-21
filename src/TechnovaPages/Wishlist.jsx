
import React from "react";
import { Link } from "react-router-dom";

function Wishlist() {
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
            <h1>Saved for later.</h1>
            <p>Your shortlist of products you may love.</p>
          </div>
        </section>

        <section className="page-visual container" aria-label="Keep the things you love">
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/devices.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Keep the things you love</h2>
            <p>Your saved products, all in one place.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="grid-3">
              <div className="product-card">
                <img
                  src="/assets/products/macbook-air.jpg"
                  alt="MacBook Air"
                />
                <div className="product-info">
                  <h3>MacBook Air M4</h3>
                  <div className="price">₹94,900</div>
                  <Link className="text-link" to="/product-details">
                    View details
                  </Link>
                </div>
              </div>

              <div className="product-card">
                <img
                  src="/assets/products/sony-wh1000xm5.jpg"
                  alt="Sony headphones"
                />
                <div className="product-info">
                  <h3>Sony WH-1000XM5</h3>
                  <div className="price">₹24,990</div>
                  <Link className="text-link" to="/product-details">
                    View details
                  </Link>
                </div>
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

export default Wishlist;
