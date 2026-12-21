
import React from "react";
import { Link } from "react-router-dom";

function Checkout() {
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
            <h1>Checkout.</h1>
            <p>A few details to complete your order.</p>
          </div>
        </section>

        <section
          className="page-visual container"
          aria-label="A smooth checkout experience"
        >
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/workspace.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>A smooth checkout experience</h2>
            <p>Add your delivery details to complete this demo order.</p>
          </div>
        </section>

        <section className="content">
          <div
            className="container grid-3"
            style={{ gridTemplateColumns: "1.2fr 0.8fr" }}
          >
            <form className="form-card">
              <h2>Delivery details</h2>

              <div className="field">
                <label htmlFor="fullName">Full name</label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Full name"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="checkoutEmail">Email</label>
                <input
                  id="checkoutEmail"
                  type="email"
                  placeholder="Email address"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="phone">Phone number</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Phone number"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  placeholder="House number, street, area"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  type="text"
                  placeholder="City"
                />
              </div>

              <div className="field">
                <label htmlFor="pin">PIN code</label>
                <input
                  id="pin"
                  type="text"
                  placeholder="PIN code"
                />
              </div>

              <h3>Payment method</h3>

              <p>
                <label>
                  <input
                    type="radio"
                    name="pay"
                    defaultChecked
                  />
                  {" "}Cash on delivery (demo)
                </label>
              </p>

              <button type="button" className="btn">
                Place order
              </button>
            </form>

            <div className="panel">
              <h3>Order summary</h3>

              <p>
                iPhone 17 Pro × 1
                <strong style={{ float: "right", color: "#202124" }}>
                  ₹1,29,900
                </strong>
              </p>

              <p>
                Nothing Ear × 1
                <strong style={{ float: "right", color: "#202124" }}>
                  ₹9,999
                </strong>
              </p>

              <hr />

              <h3>
                Total
                <span style={{ float: "right" }}>₹1,39,899</span>
              </h3>

              <p style={{ marginTop: "12px" }}>
                This is a front-end demonstration. No payment will be
                processed.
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

export default Checkout;
