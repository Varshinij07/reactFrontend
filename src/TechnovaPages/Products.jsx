
import React from "react";
import { Link } from "react-router-dom";

function Products() {
  const products = [
    { name: "iPhone 17 Pro", category: "Smartphone", price: "₹1,29,900", oldPrice: "₹1,34,900", image: "iphone-17-pro.jpg" },
    { name: "MacBook Air M4", category: "Laptop", price: "₹94,900", oldPrice: "₹99,900", image: "macbook-air.jpg" },
    { name: "Nothing Ear", category: "Audio", price: "₹9,999", oldPrice: "₹11,999", image: "nothing-ear.jpg" },
    { name: "Apple Watch SE", category: "Smartwatch", price: "₹24,900", image: "apple-watch-se.jpg" },
    { name: "Samsung Galaxy S25", category: "Smartphone", price: "₹74,999", image: "samsung-s25.jpg" },
    { name: "Dell XPS 13", category: "Laptop", price: "₹1,19,990", image: "dell-xps-13.jpg" },
    { name: "Galaxy Watch 7", category: "Smartwatch", price: "₹22,999", image: "galaxy-watch-7.jpg" },
    { name: "Sony WH-1000XM5", category: "Audio", price: "₹24,990", image: "sony-wh1000xm5.jpg" }
  ];

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <Link className="logo" to="/">TECHNO<span>VA</span></Link>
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
            <h1>The collection.</h1>
            <p>Explore our range of carefully selected everyday technology.</p>
          </div>
        </section>

        <section className="page-visual container" aria-label="Explore the collection">
          <div className="page-visual-image">
            <img src="/assets/page-visuals/devices.jpg" alt="Modern TECHNOVA technology and workspace" />
          </div>
          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Explore the collection</h2>
            <p>Everyday technology, selected with care.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Shop all</p>
                <h2>All products</h2>
              </div>
              <p>Browse the collection by product type. Product listings are presented as a front-end demo.</p>
            </div>

            <div className="grid">
              {products.map((product) => (
                <div className="product-card" key={product.name}>
                  <img
                    src={`/assets/products/${product.image}`}
                    alt={product.name}
                  />
                  <div className="product-info">
                    <span className="tag">{product.category}</span>
                    <h3>{product.name}</h3>
                    <div className="price">
                      {product.price}
                      {product.oldPrice && (
                        <span className="old-price">{product.oldPrice}</span>
                      )}
                    </div>
                    <Link className="text-link" to="/product-details">
                      View details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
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

export default Products;
