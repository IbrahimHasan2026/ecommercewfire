import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext } from "react";
import { Menu } from "../../Context/MenuContext";
import Logout from "../../Pages/auth/Logout";
import { motion } from "framer-motion";

export default function Topbar() {
  const word = "Welcome_To_Our_Store";
  const menu = useContext(Menu);
  const setIsopen = menu.setIsopen;

  return (
    <header className="Top-bar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <h3>E-commerce</h3>
          <button
            type="button"
            className="topbar-menu-toggle"
            aria-label="Toggle sidebar"
            aria-expanded={menu.isopen}
            onClick={() => setIsopen((prev) => !prev)}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        <motion.div
          className="topbar-title"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          {word}
        </motion.div>

        <div className="topbar-actions">
          <Logout />
        </div>
      </div>
    </header>
  );
}
