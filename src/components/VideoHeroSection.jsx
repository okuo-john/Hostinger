import "./VideoHeroSection.css";
import { ShieldCheck } from "lucide-react";
import herovideo from "../assets/hero.webm";

function VideoHeroSection() {
  return (
    <div className="hero-section">
      <div className="hero">
        <video src={herovideo} autoPlay muted loop playsInline></video>
        <div className="hero-content">
          <h2>Your online success <br /> starts here</h2>
          <p>
            From launching a website to growing your business, Hostinger’s got <br />
            you covered.
          </p>
          <button>Start Now</button>
          <span>
            <ShieldCheck  className="shield-icon"/>
            <h5>30-day money-back guarantee</h5>
          </span>
        </div>
      </div>
    </div>
  );
}
export default VideoHeroSection;
