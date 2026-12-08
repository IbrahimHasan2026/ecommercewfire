import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./bars.css";
import {
  faAdd,
  faCartShopping,
  faHome,
  faP,
  faUser,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import { Menu } from "../../Context/MenuContext";
import { Link, NavLink } from "react-router-dom";

export default function Sidebar() {
  const menu = useContext(Menu);
  const isOpen = menu.isopen;

  const closeMobileDrawer = () => {
    if (window.innerWidth < 784) menu.setIsopen(false);
  };

  const links = (
    <>
      <NavLink
        to="account"
        className="side-bar-link"
        onClick={closeMobileDrawer}
      >
        <FontAwesomeIcon icon={faUser} />
        <span className="side-bar-label">My Account</span>
      </NavLink>
      <NavLink
        to="addProducts"
        className="side-bar-link"
        onClick={closeMobileDrawer}
      >
        <FontAwesomeIcon icon={faAdd} />
        <span className="side-bar-label">Add product</span>
      </NavLink>
      <NavLink
        to="Products"
        className="side-bar-link"
        onClick={closeMobileDrawer}
      >
        <FontAwesomeIcon icon={faP} />
        <span className="side-bar-label">Products</span>
      </NavLink>
      <NavLink to="Cart" className="side-bar-link" onClick={closeMobileDrawer}>
        <FontAwesomeIcon icon={faCartShopping} />
        <span className="side-bar-label">Cart</span>
      </NavLink>
      <NavLink
        to="wishlist"
        className="side-bar-link"
        onClick={closeMobileDrawer}
      >
        <FontAwesomeIcon icon={faHeart} />
        <span className="side-bar-label">Wishlist</span>
      </NavLink>
      <Link to="/" className="side-bar-linkH" onClick={closeMobileDrawer}>
        <FontAwesomeIcon icon={faHome} />
        <span className="side-bar-label">Home</span>
      </Link>
    </>
  );

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close sidebar"
          onClick={() => menu.setIsopen(false)}
        />
      )}
      <aside
        className={`side-bar ${
          isOpen ? "side-bar-open" : "side-bar-collapsed"
        }`}
      >
        {links}
      </aside>
    </>
  );
}
