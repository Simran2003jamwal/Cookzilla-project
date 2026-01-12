import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import Sidebar from "./Sidebar";
import { faHome, faList, faUser, faPhone, faRobot } from "@fortawesome/free-solid-svg-icons";

export default function Navbar() {
  const [showSidebar, setShowSidebar] = useState(false);

  const links = [
    { name: "Home", path: "/", icon: faHome },
    { name: "Recipes", path: "/recipes", icon: faList },
    { name: "Portfolio", path: "/portfolio", icon: faUser },
    { name: "Contact", path: "/contact", icon: faPhone },
    { name: "AI Assistant", path: "/ai", icon: faRobot },
  ];

  return (
    <>
      <div className="navbar container">
        <Link to="/" className="logo">
          C<span>oo</span>kzilla
        </Link>

        <div className="nav">
          {links.map(link => (
            <Link key={link.name} to={link.path}>
              {link.name}
            </Link>
          ))}
        </div>

        <div
          className={showSidebar ? "icon active" : "icon"}
          onClick={() => setShowSidebar(true)}
        >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </div>

      {showSidebar && (
        <Sidebar close={() => setShowSidebar(false)} links={links} />
      )}
    </>
  );
}
