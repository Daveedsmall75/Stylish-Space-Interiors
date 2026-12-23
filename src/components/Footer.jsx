import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        {/* BRAND INFORMATION */}
        <div className="footer-brand">

          <Link to="/">
            <img
              src="/logo-transparent.png"
              alt="Stylish Space Interiors"
            />
          </Link>

          <h3>Stylish Space Interiors Ltd.</h3>

          <p>
            Creating beautiful spaces and inspiring
            everyday living through thoughtful design,
            creativity and elegance.
          </p>

          <div className="social-links">
            <a href="https://wa.me/2347085412619"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp <ArrowUpRight size={15} />
            </a>
          </div>

        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/#about">About Us</Link>
          <Link to="/#services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>

        </div>

        {/* SERVICES */}
        <div className="footer-column">

          <h3>Our Services</h3>

          <Link to="/#services">Interior Design</Link>
          <Link to="/artwork">Artwork</Link>
          <Link to="/furniture">Furniture & Decor</Link>

        </div>

        {/* CONTACT INFORMATION */}
<div className="footer-column footer-contact">
  <h3>Contact Info</h3>

  <div>
    <Phone size={17} />
    <span>+234 708 541 2619</span>
  </div>

  <div>
    <Mail size={17} />
    <span>stylishspaceinteriors@gmail.com</span>
  </div>

  <div>
    <MapPin size={17} />
    <span>Contact us for our business location</span>
  </div>
</div>

      </div>

      <div className="footer-bottom">

        <span>
          © {new Date().getFullYear()} Stylish Space Interiors Ltd.
          All rights reserved.
        </span>

        <a
  href="https://www.tiktok.com/@daveednnamdi"
  target="_blank"
  rel="noopener noreferrer"
  className="footer-credit"
>
  Designed by Daveed <ArrowUpRight size={14} />
</a>

      </div>

    </footer>
  );
}

export default Footer;