import { Star } from 'lucide-react';
import "./SecondSection.css";
import star from "../assets/stars-4.5.svg";

function SecondSection() {


    return (
        <div className="second-section">
            <div className="highted-txt">
                Trusted by
            </div>

            <h2>They succeeded online - <br /> now it’s your turn</h2>
            <div className="rating">
                <h5>Excellent</h5>
              
                    <img src={star} alt="4.5 rating" />
              
                <a href="">69,589 reviews on</a>
                <span className="star-rating"><Star /></span>
                <p>Trustpilot</p>
            </div>
        </div>
    )
}

export default SecondSection