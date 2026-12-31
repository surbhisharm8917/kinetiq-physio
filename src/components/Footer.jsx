import { Link } from "react-router-dom";
import { Camera, Users, BriefcaseBusiness, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-main">
          <Link to="/" className="brand footer-brand">
            <span className="brand-icon">K.</span>
            <span className="brand-name">
              KINETIQ
              <small>PHYSIOTHERAPY & REHABILITATION</small>
            </span>
          </Link>

          <p>
            Helping you move better, feel stronger and live a healthier life
            through personalised rehabilitation.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h3>Get in touch</h3>
          <p>Email: hello@kinetiq.example</p>
          <p>Phone: +91 98765 43210</p>
          <Link to="/contact" className="footer-cta">
            Book an appointment <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="footer-social">
          <h3>Follow us</h3>
          <div>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Camera />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Users />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness />
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} KINETIQ. Demo website created for an
          assignment.
        </p>
        <p>Move Better. Live Freely.</p>
      </div>
    </footer>
  );
}

export default Footer;
