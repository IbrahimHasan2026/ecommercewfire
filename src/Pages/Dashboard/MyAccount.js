import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRightFromBracket,
  faShieldHalved,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import { signOut } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../../Firebase";
import { getCart } from "../../Utils/cartStorage";
import { getWishlist } from "../../Utils/wishlistStorage";
import "./AccountWishlist.css";

export default function MyAccount({ user, userId }) {
  const navigate = useNavigate();
  const displayName =
    user?.displayName ||
    (user?.email ? user.email.split("@")[0] : "Valued Customer");
  const email = user?.email || "No email connected";
  const cartCount = getCart(userId).length;
  const wishlistCount = getWishlist(userId).length;

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login", { replace: true });
  };

  return (
    <main className="account-wishlist-page account-page">
      <header className="account-page-heading">
        <p className="account-eyebrow">YOUR PROFILE</p>
        <h1>My Account</h1>
      </header>

      <section className="account-layout">
        <article className="profile-card">
          <div className="profile-avatar" aria-hidden="true">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div className="profile-summary">
            <h2>{displayName}</h2>
            <p>{email}</p>
            <span className="account-status">
              <FontAwesomeIcon icon={faShieldHalved} />
              {user?.emailVerified ? "Verified account" : "Active account"}
            </span>
          </div>
        </article>

        <article className="account-panel">
          <h2>Profile Details</h2>
          <dl className="profile-details">
            <div>
              <dt>Display name</dt>
              <dd>{displayName}</dd>
            </div>
            <div>
              <dt>Email address</dt>
              <dd>{email}</dd>
            </div>
            <div>
              <dt>Account ID</dt>
              <dd>{userId ? `${userId.slice(0, 12)}...` : "Not available"}</dd>
            </div>
          </dl>
        </article>

        <article className="account-panel activity-panel">
          <h2>Recent Activity</h2>
          <div className="activity-list">
            <Link to="/Dashboard/cart" className="activity-item">
              <FontAwesomeIcon icon={faClock} />
              <div>
                <strong>Shopping cart</strong>
                <span>
                  {cartCount === 0
                    ? "No items in your cart"
                    : `${cartCount} item${cartCount === 1 ? "" : "s"} saved`}
                </span>
              </div>
            </Link>
            <Link to="/Dashboard/wishlist" className="activity-item">
              <FontAwesomeIcon icon={faClock} />
              <div>
                <strong>Wishlist</strong>
                <span>
                  {wishlistCount === 0
                    ? "No saved watches yet"
                    : `${wishlistCount} saved watch${wishlistCount === 1 ? "" : "es"}`}
                </span>
              </div>
            </Link>
          </div>
        </article>
      </section>

      <button type="button" className="account-logout" onClick={handleLogout}>
        <FontAwesomeIcon icon={faRightFromBracket} /> Logout
      </button>
    </main>
  );
}
