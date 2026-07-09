import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";
import hostingerLogo from "../assets/hostinger-white.png";
import { ChevronDown } from "lucide-react";
import { FaUserAlt } from "react-icons/fa";
import { servicesMenu } from "../data/servicesMenu";
import { exploreMenu } from "../data/exploreMenu";

function Navbar() {
  const [showServices, setShowServices] = useState(false);
  const [ShowExplore, setShowExplore] = useState(false);
  return (
    <div className="navbar">
      <div className="nav-links">
        <img src={hostingerLogo} alt="Hostinger" className="logo" />
        <div className="links">
          <Link to="#">Pricing</Link>

          <div
            className="services"
            onMouseEnter={() => setShowServices(true)}
            onMouseLeave={() => setShowServices(false)}
          >
            <Link to="#">
              Services
              <ChevronDown size={16} className="chevron-down" />
            </Link>

            {showServices && (
              <div className="mega-menu">
                <div className="mega-grid">
                  {servicesMenu.map((section) => (
                    <div className="column" key={section.title}>
                      <h4>{section.title}</h4>

                      {section.items.map((item) => (
                        <div className="menu-item" key={item.name}>
                          <h3>{item.name}</h3>

                          <p>{item.desc}</p>

                          {item.badge && (
                            <span className="badge">{item.badge}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>





          <div
            className="services"
            onMouseEnter={() => setShowExplore(true)}
            onMouseLeave={() => setShowExplore(false)}
          >
            <Link to="#">
              Explore
              <ChevronDown size={16} className="chevron-down" />
            </Link>

            {ShowExplore && (
              <div className="mega-menu">
                <div className="mega-grid">
                  {exploreMenu.map((section) => (
                    <div className="column" key={section.title}>
                      <h4>{section.title}</h4>

                      {section.items.map((item) => (
                        <div className="menu-item" key={item.name}>
                          <h3>{item.name}</h3>

                          <p>{item.desc}</p>

                          {item.badge && (
                            <span className="badge">{item.badge}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="#">1-Click OpenClaw</Link>
        </div>
      </div>
      <div className="nav-right-icons">
        <button className="ask-btn"><span>Ask AI</span></button>
        <div className="language"> EN</div>
        <span className="user">
          <FaUserAlt />
        </span>
      </div>
    </div>
  );
}

export default Navbar;
