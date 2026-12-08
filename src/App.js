import { Navigate, Route, Routes } from "react-router-dom";
//the website
import HomePages from "./Pages/Website/HomePages";
import About from "./Pages/Website/About";
import Contact from "./Pages/Website/Contact";
import Login from "./Pages/auth/Login";
import Register from "./Pages/auth/Register";

// this is private until the user signing
import Dashboard from "./Pages/Dashboard/Dashboard";
import Products from "./Pages/Dashboard/Products";
import Cart from "./Pages/Dashboard/Cart";
import Addproduct from "./Pages/Dashboard/Addproduct";
import DashboardHome from "./Pages/Dashboard/DashboardHome";
import MyAccount from "./Pages/Dashboard/MyAccount";
import Wishlist from "./Pages/Dashboard/Wishlist";

import ProtectedRout from "./Pages/auth/ProtectedRout";

import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "./Firebase";

export default function App() {
  const [user, setUser] = useState(null);
  const [isfetch, setIsFetch] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setIsFetch(false);
        return;
      }
      setUser(null);
      setIsFetch(false);
    });
    return () => unsubscribe();
  }, []);

  if (isfetch) {
    return <h2>Loading...</h2>;
  }
  const userId = user?.uid || null;
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePages />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        {/* protected routes */}
        <Route
          path="Dashboard"
          element={
            <ProtectedRout user={user}>
              <Dashboard></Dashboard>
            </ProtectedRout>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route
            path="addProducts"
            element={
              <ProtectedRout user={user} isAdmin={true}>
                <Addproduct />
              </ProtectedRout>
            }
          />
          <Route path="Products" element={<Products userId={userId} />} />
          <Route path="cart" element={<Cart userId={userId} />} />
          <Route
            path="account"
            element={<MyAccount user={user} userId={userId} />}
          />
          <Route path="wishlist" element={<Wishlist userId={userId} />} />
        </Route>
        {/* Redirect old paths and unknown URLs to the main public page. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
