import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Css/Component/button.css";
import { auth } from "../../Firebase";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  async function handlelogout() {
    await auth.signOut();
    navigate("/login", { replace: true });
  }
  return (
    <div>
      <button onClick={handlelogout} type="submite" className="submit-l">
        Logout
        <FontAwesomeIcon icon={faRightFromBracket} />
      </button>
    </div>
  );
}
