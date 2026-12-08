import React, { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../Firebase";
import { getCart, saveCart } from "../../Utils/cartStorage";
import { getWishlist, saveWishlist } from "../../Utils/wishlistStorage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

export default function ProductList({ userId }) {
  const [products, setProducts] = useState([]);
  const [toast, setToast] = useState("");

  const MAX_HOURS = 24;

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "Products"), (snapshot) => {
      const productList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productList);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!toast) return undefined;

    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addToCart = (product) => {
    const existingProducts = getCart(userId);
    const existingProductIndex = existingProducts.findIndex(
      (item) => item.id === product.id,
    );
    const productName = product.name || product.ProductName;

    if (existingProductIndex >= 0) {
      const currentQuantity =
        Number(existingProducts[existingProductIndex].quantity) || 1;
      const updatedQuantity = Math.min(MAX_HOURS, currentQuantity + 1);

      existingProducts[existingProductIndex] = {
        ...existingProducts[existingProductIndex],
        quantity: updatedQuantity,
      };

      setToast(
        updatedQuantity === MAX_HOURS
          ? `Maximum amount reached for ${productName} (Qty: ${updatedQuantity})`
          : `Increased ${productName} amount in cart (Qty: ${updatedQuantity})`,
      );
    } else {
      existingProducts.push({ ...product, quantity: 1 });
      setToast(`Added ${productName} to cart`);
    }

    saveCart(userId, existingProducts);
  };

  const addToWishlist = (product) => {
    const wishlist = getWishlist(userId);
    const productId = product.id;
    const alreadySaved = wishlist.some((item) => item.id === productId);

    if (!alreadySaved) {
      wishlist.push({
        id: productId,
        name: product.name || product.ProductName,
        description: product.description || "Premium watch · Ready to ship",
        price: product.price || product.ProductPrice,
        imageUrl: product.imageUrl || product.ProductImg,
        ProductPrice: product.price || product.ProductPrice,
        ProductName: product.name || product.ProductName,
        ProductImg: product.imageUrl || product.ProductImg,
      });
      saveWishlist(userId, wishlist);
      setToast("Added watch to wishlist");
    } else {
      setToast("This watch is already in your wishlist");
    }
  };

  return (
    <div className="product-list w-100 m-3">
      <h2>Products</h2>
      <hr />
      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-4">
            <div className="card product-card">
              <img
                src={product.imageUrl || product.ProductImg}
                alt={product.name || product.ProductName}
                className="card-img-top"
              />
              <div className="card-body">
                <h5 className="card-title">
                  {product.name || product.ProductName}
                </h5>
                <p className="cart-item-price">
                  {product.price ?? product.ProductPrice} $
                </p>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-primary flex-grow-1"
                    onClick={() => addToCart(product)}
                  >
                    Add to cart
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={() => addToWishlist(product)}
                    aria-label={`Add ${product.name || product.ProductName} to wishlist`}
                  >
                    <FontAwesomeIcon icon={faHeart} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {toast && (
        <div className="toast-notification" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
