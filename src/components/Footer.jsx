import "./Footer.css";
import visa from "../assets/visa-logo-new.jpg";
import mastercard from "../assets/master-card.jpg";
import jazzcash from "../assets/jazzcash.png";
import hostinger from "../assets/hostinger.png";
import { FaFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaYoutubeSquare } from "react-icons/fa";
import { FaReddit } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";

function Footer() {

    return (
        <div className="footer">
            <div className="first-footer-section">
                <div className="lists">
                    <h3>HOSTING</h3>
                    <ul>
                        <li>Web hosting</li>
                        <li>Hosting for wordPress</li>
                        <li>VPS hosting</li>
                        <li>Self-hosted n8m</li>
                        <li>Business email</li>
                        <li>Cloud hosting</li>
                        <li>Hosting for wooCommerce</li>
                        <li>Hosting for agencies</li>
                        <li>Minecraft hosting</li>
                        <li>Hermes agent VPS</li>
                        <li>OpenClaw</li>
                        <li>PaperClip VPS</li>
                        <li>Google Workspace</li>
                    </ul>
                </div>
                
                <div className="lists">
                    <h3>DOMAIN</h3>
                    <ul>
                        <li>Domain name search</li>
                        <li>Cheap domain names</li>
                        <li>Free Domain</li>
                        <li>WHOIS lookup</li>
                        <li>Free SSL certificate</li>
                        <li>Domain tranfer</li>
                        <li>Domain extension</li>
                    </ul>
                </div>

                <div className="lists">
                    <h3>TOOLS</h3>
                    <ul>
                        <li>Hostinger Horizone</li>
                        <li>Website Builder</li>
                        <li>AI Website Builder</li>
                        <li>Ecommerce Website Builder</li>
                        <li>Templates</li>
                        <li>Print on Demand</li>
                        <li>AI Loge Generator</li>
                        <li>Migrate to Hostinger</li>
                        <li>Hosting API</li>
                    </ul>
                </div>

                <div className="lists">
                    <h3>INFORMATION</h3>
                    <ul>
                        <li>Pricing</li>
                        <li>Review</li>
                        <li>Affiliate Program</li>
                        <li>Educational partnership</li>
                        <li>Agency directory</li>
                        <li>Roadmap</li>
                        <li>System status</li>
                        <li>Trust center</li>
                        <li>Sitemap</li>
                    </ul>
                </div>

                <div className="lists">
                    <h3>COMPANY</h3>
                    <ul>
                        <li>About Hostinger</li>
                        <li>Our technology</li>
                        <li>Blog</li>
                        <li>Student discount</li>
                    </ul>
                </div>

                <div className="lists">
                    <h3>SUPPORT</h3>
                    <ul>
                        <li>Tutorials</li>
                        <li>Knowledge Base</li>
                        <li>Hostinger academy</li>
                        <li>Contact us</li>
                        <li>Report abuse</li>
                    </ul>
                </div>

            </div>

            <div className="footer-second-section">
                <div className="first-line">
                    <div className="hostinger-logo">
                        <img src={hostinger} alt="" />
                    </div>
                    <div className="social-icon">
                      <span>  <FaLinkedin /></span>
                        <span><FaFacebook /></span>
                        <span><FaInstagram /></span>
                        <span><BsTwitterX /></span>
                        <span><FaYoutubeSquare /></span>
                        <span><FaReddit /></span>
                        <span><AiFillTikTok /></span>
                    </div>
                </div>

                <div className="second-line">
                    <div className="payment">
                        <img src={visa} alt="visa"  className="visa"/>
                        <img src={mastercard} alt="master" />
                        <img src={jazzcash} alt="jazz" />
                        <a href="">and more</a>
                    </div>
                    <div className="right">
                        <a href="">NPRD request policy</a>
                        <a href="">Privacy policy</a>
                        <a href="">Refund policy</a>
                        <a href="">Term of service</a>
                    </div>
                </div>

                <div className="third-line">
                    <p>© 2004-2026 Hostinger – Launch, grow, and succeed online, supported by AI that puts the power in your hands.</p>
                    <p>Prices are listed without VAT</p>
                </div>

                
            </div>



        </div>
    )
}
export default Footer