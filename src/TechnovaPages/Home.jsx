
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <Link className="logo" to="/">TECHNO<span>VA</span></Link>

          <nav>
            <ul className="nav-links">
              <li><Link className="active" to="/">Home</Link></li>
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
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">A considered collection of technology</p>
              <h1>Technology.<br />Simplified.</h1>
              <p>
                Discover thoughtfully selected gadgets that bring performance,
                design and everyday convenience together.
              </p>
              <Link className="btn" to="/products">Explore products</Link>
              <Link className="btn light" to="/about">Our story</Link>
            </div>

            <div className="hero-image">
              <img
                src="/assets/banners/hero-banner.jpg"
                alt="Premium collection of modern gadgets"
              />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Browse by category</p>
                <h2>Find your next favourite</h2>
              </div>
              <p>
                Explore everyday essentials, from powerful personal devices
                to audio that makes every moment better.
              </p>
            </div>

            <div className="grid">
              <Link className="category-card" to="/products">
                <img src="/assets/categories/smartphones.jpg" alt="Smartphones" />
                <h3>Smartphones</h3>
                <p>Power in your pocket</p>
              </Link>

              <Link className="category-card" to="/products">
                <img src="/assets/categories/laptops.jpg" alt="Laptops" />
                <h3>Laptops</h3>
                <p>Made for getting things done</p>
              </Link>

              <Link className="category-card" to="/products">
                <img src="/assets/categories/audio.jpg" alt="Audio gadgets" />
                <h3>Audio</h3>
                <p>Hear every detail</p>
              </Link>

              <Link className="category-card" to="/products">
                <img src="/assets/categories/smartwatches.jpg" alt="Smartwatches" />
                <h3>Smartwatches</h3>
                <p>Stay connected</p>
              </Link>
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#e9ebeb" }}>
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Curated for you</p>
                <h2>Featured products</h2>
              </div>
              <Link className="text-link" to="/products">
                View all products
              </Link>
            </div>

            <div className="grid">
              <div className="product-card">
                <img src="/assets/products/iphone-17-pro.jpg" alt="iPhone 17 Pro" />
                <div className="product-info">
                  <span className="tag">Bestseller</span>
                  <h3>iPhone 17 Pro</h3>
                  <p>Pro performance. Beautifully refined.</p>
                  <div className="price">
                    ₹1,29,900 <span className="old-price">₹1,34,900</span>
                  </div>
                  <Link className="text-link" to="/product-details">View details</Link>
                </div>
              </div>

              <div className="product-card">
                <img src="/assets/products/macbook-air.jpg" alt="MacBook Air" />
                <div className="product-info">
                  <span className="tag">Popular</span>
                  <h3>MacBook Air M4</h3>
                  <p>Light, capable and ready to go.</p>
                  <div className="price">
                    ₹94,900 <span className="old-price">₹99,900</span>
                  </div>
                  <Link className="text-link" to="/product-details">View details</Link>
                </div>
              </div>

              <div className="product-card">
                <img src="/assets/products/nothing-ear.jpg" alt="Nothing Ear" />
                <div className="product-info">
                  <span className="tag">Featured</span>
                  <h3>Nothing Ear</h3>
                  <p>Immersive sound with a distinct design.</p>
                  <div className="price">
                    ₹9,999 <span className="old-price">₹11,999</span>
                  </div>
                  <Link className="text-link" to="/product-details">View details</Link>
                </div>
              </div>

              <div className="product-card">
                <img src="/assets/products/sony-wh1000xm5.jpg" alt="Sony headphones" />
                <div className="product-info">
                  <span className="tag">Audio</span>
                  <h3>Sony WH-1000XM5</h3>
                  <p>Comfort meets focused listening.</p>
                  <div className="price">₹24,990</div>
                  <Link className="text-link" to="/product-details">View details</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dark-band">
          <div className="container">
            <p className="eyebrow">The TECHNOVA approach</p>
            <h2>Less noise. Better choices.</h2>
            <p>
              We bring useful technology and considered design together,
              so choosing your next device feels simple.
            </p>
            <Link className="btn light" to="/about">Discover TECHNOVA</Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link className="logo" to="/">TECHNO<span>VA</span></Link>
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

export default Home;
