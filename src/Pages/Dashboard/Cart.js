import React, { useEffect, useState } from "react";
import { getCart, saveCart } from "../../Utils/cartStorage";

const MIN_HOURS = 1;
const MAX_HOURS = 24;

export default function Cart({ userId }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedProducts = getCart(userId);
    const normalizedCart = storedProducts.map((product) => {
      const quantity = Number(product.quantity);

      return {
        ...product,
        quantity: Number.isFinite(quantity)
          ? Math.min(MAX_HOURS, Math.max(MIN_HOURS, Math.floor(quantity)))
          : MIN_HOURS,
      };
    });

    setCart(normalizedCart);

    // Persist normalization (for example, old quantities outside 1–24).
    saveCart(userId, normalizedCart);
  }, [userId]);

  const updateQuantity = (index, quantity) => {
    const numericQuantity = Number(quantity);
    const clampedQuantity = Number.isFinite(numericQuantity)
      ? Math.min(MAX_HOURS, Math.max(MIN_HOURS, Math.floor(numericQuantity)))
      : MIN_HOURS;

    const updatedCart = cart.map((product, productIndex) =>
      productIndex === index
        ? { ...product, quantity: clampedQuantity }
        : product,
    );

    setCart(updatedCart);
    saveCart(userId, updatedCart);
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    saveCart(userId, updatedCart);
  };

  const subtotal = cart.reduce(
    (acc, product) => acc + product.ProductPrice * product.quantity,
    0,
  );

  return (
    <div className="cart w-100 m-3">
      <h2>Your Cart</h2>
      <hr />
      <ul className="cart-list">
        {cart.length > 0 ? (
          cart.map((product, index) => (
            <li key={index} className="cart-item">
              <img
                src={product.imageUrl || product.ProductImg}
                alt={product.name || product.ProductName}
                className="cart-item-img"
              />
              <div className="cart-item-details d-flex align-items-center justify-content-between">
                <div>
                  <p className="cart-item-name">
                    {product.name || product.ProductName}
                  </p>
                  <p className="cart-item-price">
                    ${Number(product.ProductPrice).toFixed(2)} each
                  </p>
                  <p className="cart-item-price">
                    Subtotal: $
                    {(Number(product.ProductPrice) * product.quantity).toFixed(
                      2,
                    )}
                  </p>
                </div>
                <div className="d-flex align-items-center justify-content-between">
                  <input
                    type="number"
                    min={MIN_HOURS}
                    max={MAX_HOURS}
                    step="1"
                    value={product.quantity}
                    onChange={(e) => updateQuantity(index, e.target.value)}
                    onBlur={(e) => updateQuantity(index, e.target.value)}
                    className="quantity-input"
                    aria-label={`Hours for ${product.name || product.ProductName}`}
                  />
                  <span className="cart-item-price m-2">$</span>
                  <button
                    onClick={() => removeFromCart(index)}
                    className="btn btn-danger removeitem"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))
        ) : (
          <p>Your cart is empty.</p>
        )}
      </ul>
      <div className="cart-subtotal">
        <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
      </div>
    </div>
  );
}
