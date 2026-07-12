import { FiPhone, FiMail, FiInstagram, FiMapPin } from 'react-icons/fi';

const OFFICE_ADDRESS = 'Villa No. A-215, Amarpali Leisure Valley, GH-02, Techno Zone 4, Greater Noida – 201306, Uttar Pradesh, India';
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS)}`;

/**
 * ConnectSection — premium "Connect With Odhni" founder & contact block,
 * built from the official Odhni visiting card as the source of truth.
 */
export default function ConnectSection() {
  return (
    <section id="connect" className="connect-section container">
      <div className="section-title">
        <h2>Connect With Odhni</h2>
        <p>Reach out to us directly — we'd love to hear from you</p>
        <div className="divider"></div>
      </div>

      <div className="connect-grid">
        {/* LEFT — Brand identity */}
        <div className="connect-brand">
          <img
            src="/images/odhni-logo.jpg"
            alt="Odhni - Hindustani Paridhan"
            className="connect-logo"
          />
          <h3 className="connect-brand-name">Odhni Hindustani</h3>
          <p className="connect-brand-tagline">Elegance in Every Fold</p>

          <img
            src="/images/odhni-visiting-card.png"
            alt="Odhni Hindustani business contact card"
            className="connect-card-preview"
          />
        </div>

        {/* RIGHT — Contact details */}
        <div className="connect-info">
          <div className="connect-founder">
            <span className="connect-founder-name">Madhuri Gupta</span>
            <span className="connect-founder-role">Founder &amp; Proprietor</span>
          </div>

          <ul className="connect-info-list">
            <li>
              <a href="tel:+919910395926" aria-label="Call Odhni at +91 99103 95926">
                <span className="connect-info-icon"><FiPhone /></span>
                <span>+91 99103 95926</span>
              </a>
            </li>
            <li>
              <a href="mailto:odhni.hindustani2@gmail.com" aria-label="Email Odhni at odhni.hindustani2@gmail.com">
                <span className="connect-info-icon"><FiMail /></span>
                <span>odhni.hindustani2@gmail.com</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/odhni_hindustani"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Odhni on Instagram @odhni_hindustani"
              >
                <span className="connect-info-icon"><FiInstagram /></span>
                <span>@odhni_hindustani</span>
              </a>
            </li>
            <li>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Odhni's office address in Google Maps"
              >
                <span className="connect-info-icon"><FiMapPin /></span>
                <span>
                  Villa No. A-215, Amarpali Leisure Valley,<br />
                  GH-02, Techno Zone 4, Greater Noida – 201306,<br />
                  Uttar Pradesh, India
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
