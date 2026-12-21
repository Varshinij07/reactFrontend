
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const handleSignup = (event) => {
    event.preventDefault();

    const password = event.target.password.value;
    const confirm = event.target.confirm.value;

    if (password !== confirm) {
      alert("Passwords do not match. Please try again.");
      return;
    }

    alert("Demo account created successfully! Please login.");
    navigate("/login");
  };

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
            <h1>Create your account</h1>
            <p>Join TECHNOVA for a simpler shopping experience.</p>
          </div>
        </section>

        <section className="page-visual container" aria-label="Start your TECHNOVA journey">
          <div className="page-visual-image">
            <img
              src="/assets/page-visuals/workspace.jpg"
              alt="Modern TECHNOVA technology and workspace"
            />
          </div>

          <div className="page-visual-copy">
            <p className="eyebrow">THE TECHNOVA EXPERIENCE</p>
            <h2>Start your TECHNOVA journey</h2>
            <p>Create an account and keep your favourite technology close.</p>
          </div>
        </section>

        <section className="content">
          <div className="container form-layout">
            <form className="form-card" onSubmit={handleSignup}>
              <h2>Create your account</h2>
              <p>Join TECHNOVA for a simpler shopping experience.</p>

              <div className="field">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="confirm">Confirm password</label>
                <input
                  id="confirm"
                  name="confirm"
                  type="password"
                  placeholder="Re-enter password"
                  required
                />
              </div>

              <button type="submit" className="btn">
                Create your account
              </button>

              <p className="form-note">
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </form>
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

export default Signup;
