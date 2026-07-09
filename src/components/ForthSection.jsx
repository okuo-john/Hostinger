import "./ForthSection.css"
import vibeCode from "../assets/vibe-code.webm"

function ForthSection() {

    return (

        <div className="forth-section">
            <span className="highted-text">Build and launch</span>
            <h2>From idea to online, quicker <br /> and slicker</h2>
            <div className="vibe-code">
                <video src={vibeCode} autoPlay muted loop playsInline></video>
                <div className="left-txt">
                    <span className="hostinger-hori"> Hostinger Horizons</span>
                    <h3>Vibe code your website or web app <br />today</h3>
                   <p> Describe what you want, and Horizons builds it for you. No technical skills needed.</p>
                   <a href="">Create with Horizons</a><br /><br />
                   <hr />
                </div>
            </div>
        </div>

    )
}

export default ForthSection