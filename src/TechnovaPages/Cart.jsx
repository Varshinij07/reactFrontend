
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [quantity1, setQuantity1] = useState(1);
  const [quantity2, setQuantity2] = useState(1);

  const price1 = 94900;
  const price2 = 9999;

  const subtotal = quantity1 * price1 + quantity2 * price2;

  const formatPrice = (price) =>
    "₹" + price.toLocaleString("en-IN");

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
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">TECHNOVA / SHOPPING</p>
            <h1>Your shopping cart.</h1>
            <p>Review your selected gadgets before checkout.</p>
          </div>
        </section>

        <section className="content">
          <div className="container">
            <div className="panel">
              <h2>Shopping bag</h2>

              <div className="cart-item">
                <img
                  src="/assets/products/macbook-air.jpg"
                  alt="MacBook Air M4"
                  width="150"
                />

                <div>
                  <h3>MacBook Air M4</h3>
                  <p>Laptop</p>
                  <p>{formatPrice(price1)}</p>

                  <label htmlFor="quantity1">Quantity:</label>
                  <input
                    id="quantity1"
                    type="number"
                    min="1"
                    value={quantity1}
                    onChange={(e) =>
                      setQuantity1(Math.max(1, Number(e.target.value) || 1))
                    }
                  />
                </div>
              </div>

              <hr />

              <div className="cart-item">
                <img
                  src="/assets/products/nothing-ear.jpg"
                  alt="Nothing Ear"
                  width="150"
                />

                <div>
                  <h3>Nothing Ear</h3>
                  <p>Audio Gadget</p>
                  <p>{formatPrice(price2)}</p>

                  <label htmlFor="quantity2">Quantity:</label>
                  <input
                    id="quantity2"
                    type="number"
                    min="1"
                    value={quantity2}
                    onChange={(e) =>
                      setQuantity2(Math.max(1, Number(e.target.value) || 1))
                    }
                  />
                </div>
              </div>

              <hr />

              <h2>Order summary</h2>

              <p>
                Subtotal: <strong>{formatPrice(subtotal)}</strong>
              </p>

              <p>Shipping: Free</p>

              <h2>Total: {formatPrice(subtotal)}</h2>

              <Link className="btn" to="/checkout">
                Proceed to checkout
              </Link>

              <p>
                <Link to="/products">Continue shopping</Link>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom">
            <span>© 2026 TECHNOVA. All rights reserved.</span>
            <Link to="/privacy">Privacy policy</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Cart;
