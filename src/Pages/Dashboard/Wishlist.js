import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faHeart,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { getWishlist, saveWishlist } from "../../Utils/wishlistStorage";
import { getCart, saveCart } from "../../Utils/cartStorage";
import "./AccountWishlist.css";

export default function Wishlist({ userId }) {
  const [wishlist, setWishlist] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => setWishlist(getWishlist(userId)), [userId]);

  useEffect(() => {
    if (!message) return undefined;
    const timer = window.setTimeout(() => setMessage(""), 2500);
    return () => window.clearTimeout(timer);
  }, [message]);

  const removeItem = (itemId) => {
    const updated = wishlist.filter(
      (item) => (item.id || item.name) !== itemId,
    );
    setWishlist(updated);
    saveWishlist(userId, updated);
  };

  const addToCart = (item) => {
    const cart = getCart(userId);
    const itemId = item.id || item.name;
    const existingIndex = cart.findIndex(
      (cartItem) => (cartItem.id || cartItem.name) === itemId,
    );

    if (existingIndex >= 0) {
      cart[existingIndex].quantity = Math.min(
        24,
        (Number(cart[existingIndex].quantity) || 1) + 1,
      );
    } else {
      cart.push({
        ...item,
        id: itemId,
        name: item.name || item.ProductName,
        ProductName: item.name || item.ProductName,
        imageUrl: item.imageUrl || item.image || item.ProductImg,
        ProductImg: item.imageUrl || item.image || item.ProductImg,
        price: item.price || item.ProductPrice,
        ProductPrice:
          Number(
            String(item.price || item.ProductPrice).replace(/[^0-9.]/g, ""),
          ) || 0,
        quantity: 1,
      });
    }

    saveCart(userId, cart);
    setMessage(`${item.name || item.ProductName} added to cart`);
  };

  return (
    <main className="account-wishlist-page wishlist-page">
      <header className="account-page-heading">
        <p className="account-eyebrow">SAVED FOR LATER</p>
        <h1>My Wishlist</h1>
      </header>

      {wishlist.length === 0 ? (
        <section className="wishlist-empty">
          <div className="wishlist-empty-icon">
            <FontAwesomeIcon icon={faHeart} />
          </div>
          <h2>Your wishlist is empty</h2>
          <p>
            Save the watches you love and find them here whenever you're ready.
          </p>
          <Link className="account-primary-button" to="/Dashboard/Products">
            <FontAwesomeIcon icon={faCartShopping} /> Browse Watches
          </Link>
        </section>
      ) : (
        <section className="wishlist-grid" aria-label="Saved watches">
          {wishlist.map((item) => {
            const itemId = item.id || item.name;
            return (
              <article className="wishlist-card" key={itemId}>
                <div className="wishlist-card-image">
                  <img
                    src={item.imageUrl || item.image || item.ProductImg}
                    alt={item.name || item.ProductName}
                  />
                </div>
                <div className="wishlist-card-content">
                  <h2>{item.name || item.ProductName}</h2>
                  <p>{item.description || "Premium watch · Ready to ship"}</p>
                  <strong>
                    {item.price ||
                      `$${Number(item.ProductPrice || 0).toFixed(2)}`}
                  </strong>
                  <div className="wishlist-card-actions">
                    <button
                      type="button"
                      className="wishlist-add-cart"
                      onClick={() => addToCart(item)}
                    >
                      <FontAwesomeIcon icon={faCartShopping} /> Add to Cart
                    </button>
                    <button
                      type="button"
                      className="wishlist-remove"
                      onClick={() => removeItem(itemId)}
                      aria-label={`Remove ${item.name || item.ProductName} from wishlist`}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {message && (
        <div className="wishlist-toast" role="status">
          {message}
        </div>
      )}
    </main>
  );
}
