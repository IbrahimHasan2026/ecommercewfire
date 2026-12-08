import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faUser,
  faHeart,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import "./DashboardHome.css";

const collections = [
  {
    title: "Luxury Automatic",
    subtitle: "Mechanical excellence",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Sport Chronograph",
    subtitle: "Built for every challenge",
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Smart Hybrid",
    subtitle: "Classic looks, smart life",
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Vintage Edition",
    subtitle: "Icons with a rich history",
    image:
      "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=900&q=85",
  },
];

const arrivals = [
  {
    name: "Titanium Case — Leather Strap",
    description: "Automatic movement · Sapphire crystal",
    price: "$499.00",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Midnight Steel Chronograph",
    description: "Precision chronograph · 100m water resistance",
    price: "$649.00",
    image:
      "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Classic Gold Automatic",
    description: "Slim profile · Italian leather strap",
    price: "$799.00",
    image:
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=700&q=85",
  },
];

export default function DashboardHome() {
  return (
    <main className="dashboard-home">
      <section className="watch-hero" aria-labelledby="watch-hero-title">
        <img
          className="watch-hero-image"
          src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1800&q=90"
          alt="Premium automatic watch"
        />
        <div className="watch-hero-overlay" />
        <div className="watch-hero-content">
          <p className="watch-hero-kicker">THE 2026 COLLECTION</p>
          <h1 id="watch-hero-title">PRECISION &amp; STYLE</h1>
          <p className="watch-hero-tagline">
            Timeless elegance, made for today.
          </p>
          <Link className="watch-hero-cta" to="Products">
            Shop All <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
      </section>

      <section className="store-section collections-section">
        <div className="store-section-heading">
          <div>
            <p className="store-eyebrow">EXPLORE THE EDIT</p>
            <h2>Featured Collections</h2>
          </div>
          <Link to="Products" className="store-view-link">
            View all <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>

        <div className="collection-grid">
          {collections.map((collection) => (
            <Link
              className="collection-card"
              to="Products"
              key={collection.title}
            >
              <img src={collection.image} alt={collection.title} />
              <div className="collection-card-shade" />
              <div className="collection-card-copy">
                <h3>{collection.title}</h3>
                <p>{collection.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="store-section arrivals-section">
        <div className="store-section-heading">
          <div>
            <p className="store-eyebrow">JUST LANDED</p>
            <h2>New Arrivals</h2>
          </div>
        </div>

        <div className="arrival-track">
          {arrivals.map((watch) => (
            <article className="arrival-card" key={watch.name}>
              <div className="arrival-image-wrap">
                <img src={watch.image} alt={watch.name} />
              </div>
              <div className="arrival-card-copy">
                <h3>{watch.name}</h3>
                <p>{watch.description}</p>
                <div className="arrival-card-footer">
                  <strong>{watch.price}</strong>
                  <Link
                    className="arrival-cart-button"
                    to="cart"
                    aria-label={`View cart for ${watch.name}`}
                  >
                    <FontAwesomeIcon icon={faCartShopping} />
                    <span>Quick View</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="dashboard-actions" aria-label="Quick account actions">
        <Link to="cart" className="dashboard-action">
          <FontAwesomeIcon icon={faCartShopping} />
          <span>View Cart</span>
        </Link>
        <Link to="account" className="dashboard-action">
          <FontAwesomeIcon icon={faUser} />
          <span>My Account</span>
        </Link>
        <Link to="wishlist" className="dashboard-action">
          <FontAwesomeIcon icon={faHeart} />
          <span>Wishlist</span>
        </Link>
      </footer>
    </main>
  );
}
