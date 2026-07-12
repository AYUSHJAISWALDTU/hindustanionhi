import { Link } from 'react-router-dom';
import { FiInstagram, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

const OFFICE_ADDRESS = 'Villa No. A-215, Amarpali Leisure Valley, GH-02, Techno Zone 4, Greater Noida – 201306, Uttar Pradesh, India';
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS)}`;

/**
 * Footer — site-wide footer with brand info, links, and social
 */
export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <img
            src="/images/odhni-logo.jpg"
            alt="Odhni - Hindustani Paridhan"
            className="footer-logo"
          />
          <p className="footer-tagline">Elegance in Every Fold</p>
          <p>
            Celebrating the timeless beauty of Indian ethnic fashion. From handwoven
            sarees to modern kurtis — discover handcrafted pieces that tell a story of tradition
            and elegance. Made in India with love.
          </p>
          <div className="footer-social">
            <a href="tel:+919910395926" aria-label="Call Odhni at +91 99103 95926"><FiPhone /></a>
            <a href="mailto:odhni.hindustani2@gmail.com" aria-label="Email Odhni at odhni.hindustani2@gmail.com"><FiMail /></a>
            <a href="https://www.instagram.com/odhni_hindustani" target="_blank" rel="noopener noreferrer" aria-label="Follow Odhni on Instagram @odhni_hindustani"><FiInstagram /></a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label="Open Odhni's office address in Google Maps"><FiMapPin /></a>
          </div>
        </div>

        {/* Shop */}
        <nav className="footer-col" aria-label="Shop categories">
          <h4>Shop</h4>
          <Link to="/shop?category=sarees">Sarees</Link>
          <Link to="/shop?category=kurtis">Kurtis</Link>
          <Link to="/shop?category=lehengas">Lehengas</Link>
          <Link to="/shop?category=dupattas">Dupattas &amp; Odhnis</Link>
          <Link to="/shop?category=festive-wear">Festive Wear</Link>
          <Link to="/shop">All Products</Link>
        </nav>

        {/* Help */}
        <nav className="footer-col" aria-label="Customer help">
          <h4>Help</h4>
          <Link to="/shop">Size Guide</Link>
          <Link to="/shop">Shipping Info</Link>
          <Link to="/shop">Returns &amp; Exchange</Link>
          <Link to="/shop">FAQs</Link>
          <a href="/#connect">Contact Us</a>
        </nav>

        {/* Company */}
        <nav className="footer-col" aria-label="Company info">
          <h4>Company</h4>
          <Link to="/">About Us</Link>
          <Link to="/">Our Story</Link>
          <Link to="/">Blog</Link>
          <Link to="/">Careers</Link>
          <Link to="/">Privacy Policy</Link>
          <Link to="/">Terms &amp; Conditions</Link>
        </nav>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Odhni – Hindustani Paridhan. All rights reserved. Made with 🪷 in India.
      </div>
    </footer>
  );
}
