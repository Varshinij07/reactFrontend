
import React from "react";
import { Link } from "react-router-dom";

function ProductDetails() {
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
              <li><Link className="active" to="/products">Products</Link></li>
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
            <h1>Product details.</h1>
            <p>A closer look at one of our featured devices.</p>
          </div>
        </section>

        <section
          className="page-visual container"
          aria-label="Details that matter"
        >
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/devices.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Details that matter</h2>
            <p>
              Take a closer look at the features of your next device.
            </p>
          </div>
        </section>

        <section className="content">
          <div className="container hero-grid">
            <div className="product-card">
              <img
                src="/assets/products/iphone-17-pro.jpg"
                alt="iPhone 17 Pro"
              />
            </div>

            <div>
              <p className="eyebrow">Featured smartphone</p>
              <h2>iPhone 17 Pro</h2>

              <p>
                Designed for powerful everyday performance, clear photography
                and a premium user experience.
              </p>

              <div className="price" style={{ fontSize: "1.4rem" }}>
                ₹1,29,900 <span className="old-price">₹1,34,900</span>
              </div>

              <p style={{ marginTop: "18px" }}>Highlights</p>

              <ul className="list-clean">
                <li>Premium build and refined design</li>
                <li>Advanced camera experience</li>
                <li>Fast, responsive performance</li>
                <li>Intuitive everyday software experience</li>
              </ul>

              <Link className="btn" to="/cart">
                Add to cart
              </Link>

              <Link className="btn light" to="/wishlist">
                Add to wishlist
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

export default ProductDetails;
