import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "../../Components/Website/NavBar/Navbar";
import { faAddressCard } from "@fortawesome/free-solid-svg-icons";
import aboutUsHeading from "../../Images/about-us-page-heading.jpg";

export default function About() {
  return (
    <>
      <Navbar />
      <div
        className="website-about px-3 px-md-5"
        style={{ minHeight: "100vh", backgroundColor: "beige" }}
      >
        <h3 className="p-5 gap-3 d-flex">
          <FontAwesomeIcon icon={faAddressCard} />
          <p>About us and Our Project :</p>
        </h3>
        <h5>
          we are group of student want to build this project to make the
          operation of shopping more easier !
        </h5>
        <h6>
          the kind of shopping we created is a watches shop
          <br />
          <br />
          Choose a watch that matches your style.
        </h6>
        <img
          src={aboutUsHeading}
          alt="Luxury watches banner"
          style={{
            display: "block",
            width: "100%",
            maxHeight: "55vh",
            objectFit: "contain",
          }}
        />
      </div>
    </>
  );
}
