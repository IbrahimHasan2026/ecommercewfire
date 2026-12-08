// import { Form } from "react-bootstrap";
import { NavLink, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import "../../../Pages/Website/Home.css";
import Logout from "../../../Pages/auth/Logout";
import { useEffect, useState } from "react";
import { auth } from "../../../Firebase";
import { onAuthStateChanged } from "firebase/auth";

export default function Navbar() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        return;
      }
      setUser(null);
    });
    return () => unsubscribe();
  }, []);

  return (
    <nav className="main-navbar py-3">
      <Container className="respon">
        <div className="navbar-layout d-flex align-items-center justify-content-between">
          <Link className="navbar-logo" to="/">
            <img
              src={require("../../../Images/Orange Simple Online Shopping Logo (2).png")}
              alt="logo"
            />
          </Link>

          <div className="med navbar-center" aria-label="Main navigation">
            <NavLink
              end
              className={({ isActive }) => `same${isActive ? " active" : ""}`}
              to="/"
            >
              Home
            </NavLink>

            <NavLink
              className={({ isActive }) => `same${isActive ? " active" : ""}`}
              to="/about"
            >
              About
            </NavLink>
            <NavLink
              className={({ isActive }) => `same${isActive ? " active" : ""}`}
              to="/contact"
            >
              Contact
            </NavLink>
          </div>

          <div className="navbar-auth">
            {!user && (
              <div className="d-flex gap-1 auth-links">
                <NavLink
                  to="/register"
                  style={{ textAlign: "center" }}
                  className="submit"
                >
                  Register
                </NavLink>
                <NavLink
                  to="/login"
                  style={{ textAlign: "center" }}
                  className="submit"
                >
                  Login
                </NavLink>
              </div>
            )}
            {user && <Logout />}
          </div>
        </div>
      </Container>
    </nav>
  );
}
