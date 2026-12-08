import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

import { db } from "../../Firebase";

export default function Addproduct() {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productImg, setProductImg] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const types = ["image/png", "image/jpeg"];

  function productImgHandler(e) {
    const selectedFile = e.target.files[0];

    if (selectedFile && types.includes(selectedFile.type)) {
      setProductImg(selectedFile);
      setError("");
    } else {
      setProductImg(null);
      setError("Please select a valid image type (jpg or png)");
    }
  }

  const addProduct = async (e) => {
    e.preventDefault();

    if (!productName.trim()) {
      setError("Please enter a product name");
      return;
    }

    if (Number(productPrice) <= 0) {
      setError("Please enter a valid product price");
      return;
    }

    if (!productImg) {
      setError("Please select an image");
      return;
    }

    // Create React App reads REACT_APP_* variables from .env.
    // VITE_* names are also supported if this project is adapted to Vite.
    const cloudName =
      process.env.REACT_APP_CLOUDINARY_CLOUD_NAME ||
      process.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset =
      process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET ||
      process.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      setError(
        "Cloudinary is not configured. Set REACT_APP_CLOUDINARY_CLOUD_NAME and REACT_APP_CLOUDINARY_UPLOAD_PRESET in .env",
      );
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("file", productImg);
      formData.append("upload_preset", uploadPreset);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Cloudinary upload failed");
      }

      if (!data.secure_url) {
        throw new Error("Cloudinary did not return a secure image URL");
      }

      await addDoc(collection(db, "Products"), {
        name: productName.trim(),
        price: Number(productPrice),
        imageUrl: data.secure_url,
        // Legacy fields keep older product and cart views compatible.
        ProductName: productName.trim(),
        ProductPrice: Number(productPrice),
        ProductImg: data.secure_url,
        createdAt: serverTimestamp(),
      });

      setProductName("");
      setProductPrice("");
      setProductImg(null);
      document.getElementById("file").value = "";
      setSuccess("Product added successfully");
    } catch (err) {
      setError(err.message || "Failed to add the product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-100 m-3">
      <h2>ADD PRODUCTS</h2>
      <hr />
      <form autoComplete="off" className="form-group" onSubmit={addProduct}>
        <label htmlFor="product-name">Product Name</label>
        <input
          id="product-name"
          type="text"
          className="form-control"
          required
          onChange={(e) => setProductName(e.target.value)}
          value={productName}
          disabled={loading}
        />
        <br />
        <label htmlFor="product-price">Product Price</label>
        <input
          id="product-price"
          type="number"
          min="0.01"
          step="0.01"
          className="form-control"
          required
          onChange={(e) => setProductPrice(e.target.value)}
          value={productPrice}
          disabled={loading}
        />
        <br />
        <label htmlFor="file">Product Image</label>
        <input
          type="file"
          className="form-control"
          id="file"
          accept="image/png,image/jpeg"
          required
          onChange={productImgHandler}
          disabled={loading}
        />
        <br />
        <button
          type="submit"
          className="btn btn-success btn-md mybtn"
          disabled={loading}
        >
          {loading ? "UPLOADING..." : "ADD"}
        </button>
      </form>
      {error && <span className="error-msg text-danger">{error}</span>}
      {success && <span className="success-msg text-success">{success}</span>}
    </div>
  );
}
