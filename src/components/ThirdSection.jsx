import "./ThirdSection.css";
import pic1 from "../assets/pic1.png"
import pic2 from "../assets/pic2.png"
import pic3 from "../assets/pic3.png"
import cnet from "../assets/cnet.png"
import forbes from "../assets/forbes.png" 
import techradar from "../assets/techradar.png"
import wirecutter from "../assets/wirecultter.png"
import wired from "../assets/wired.png"
import pc from "../assets/pc.png"

function ThirdSection() {

    const avatarUrl = `https://i.pravatar.cc/50?u=${encodeURIComponent(name || "user")}`;

    return (

      <div className="third-section">
        <div className="reviews">

          <div className="review-card">
            <div className="top">
              <img src={pic1} alt="" />
              <h3>“Thanks to Hostinger's simple dashboard, we can manage our WordPress website ourselves.”</h3>
              <span>Cloud hosting</span>
              <span>Domains</span>
              <span>Email</span>
            </div>
            <div className="bottom">
              <img src={avatarUrl} alt="" />
              <div className="txts">
                <h4>Elise Hernaez</h4>
                <p>Business owner</p>
              </div>
            </div>

          </div>

          <div className="review-card">
            <div className="top">
              <img src={pic2} alt="" />
              <h3>“Hostinger is the best hosting provider I’ve ever used. The support is amazing and the prices are unbeatable.”</h3>
              <span>Hostinger Horizons</span>
            </div>
            <div className="bottom">
              <img src={avatarUrl} alt="" />
              <div className="txts">
                <h4>Jordi Rober</h4>
                <p>Marketing expert</p>
              </div>
            </div>

          </div>

          <div className="review-card">
            <div className="top">
              <img src={pic3} alt="" />
              <h3>“Hostinger AI Website Builder takes out a lot of manual work. The website I built was spot on - I had to make only a few changes.”</h3>
              <span>Website builder</span>
              <span>Domains</span>
              <span>Email</span>
            </div>
            <div className="bottom">
              <img src={avatarUrl} alt="" />
              <div className="txts">
                <h4>Jarrott Brown</h4>
                <p>Business owner</p>
              </div>
            </div>

          </div>

          <div className="review-card">
            <div className="top">
              <img src={pic1} alt="" />
              <h3>“I've been recommending my clients to migrate to Hostinger. Everything is easy, and new features come out all the time.”</h3>
              <span>Cloud hosting</span>
              <span>Domains</span>
              <span>Email</span>
            </div>
            <div className="bottom">
              <img src={avatarUrl} alt="" />
              <div className="txts">
                <h4>Anna Franques</h4>
                <p>Digital designer & developer</p>
              </div>
            </div>

          </div>

          <div className="review-card">
            <div className="top">
              <img src={pic2} alt="" />
              <h3>“Ever had an idea for a website or tool? With Hostinger Horizons, you explain it, and the AI just builds it.”</h3>
              <span>Hostinger Horizons</span>
            </div>
            <div className="bottom">
              <img src={avatarUrl} alt="" />
              <div className="txts">
                <h4>Albert Bermejo</h4>
                <p>Content creator</p>
              </div>
            </div>

          </div>

          <div className="review-card">
            <div className="top">
              <img src={pic3} alt="" />
              <h3>“Hostinger Website Builder offers the most user-friendly experience I've ever encountered.”</h3>
              <span>Website builder</span>
              <span>Domains</span>
            </div>
            <div className="bottom">
              <img src={avatarUrl} alt="" />
              <div className="txts">
                <h4>Mitch Cardoza</h4>
                <p>Guitarist, singer and producer</p>
              </div>
            </div>

          </div>
        </div>
        <div className="company">
              <img src={techradar} alt="TECHRADAR" />
              <img src={wirecutter} alt="Wirecultter" />
              <img src={wired} alt="WIRED" />
              <img src={cnet} alt="CNET" />
              <img src={forbes} alt="Forbes" />
              <img src={pc} alt="pv" />


        </div>
      </div>
    )
}

export default ThirdSection