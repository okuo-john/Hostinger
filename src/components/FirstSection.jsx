import "./FirstSection.css";
import { MoveUpRight } from 'lucide-react';

function FirstSection() {
  return (
    <div className="first-section">
      <div className="price-section">
        <div className="price-card">
          <div className="txt">
            <h2>Plans and prices</h2>
            <MoveUpRight  className="move-up"/>
            <p>
              Explore package full of built-in tools, services, <br />
              and bonus features.
            </p>
          </div>
          <div className="price-tag">
            <h5>From</h5>
            
            <span className="price">
              <strike>N</strike>2,900/
            </span>
            <span>month</span>
          </div>
        </div>

        <div className="price-card">
          <div className="txt">
            <h2>Vibe code websites</h2>
            <MoveUpRight  className="move-up"/>
            <p>
              Describe what you want, an horizon builds it. <br />
              No technical skills needed.
            </p>
          </div>
          <div className="price-tag">
            <h4>Try for free</h4>
            <p>No credit card required</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default FirstSection;
