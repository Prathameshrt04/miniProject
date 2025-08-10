import { Link } from 'react-router-dom';
import { Home, Mail, Phone, Instagram, Twitter, Facebook, MapPin, ChevronRight, Heart } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Footer Top Section */}
      <div className="footer-container">
        <div className="footer-grid">
          {/* Company Information */}
          <div className="footer-section">
            <div className="company-info">
              <div className="logo-container">
                <Home className="logo-icon" size={20} />
              </div>
              <h3 className="company-title">HomeGenie</h3>
            </div>
            <p className="company-description">
              Your smart solution for predicting home prices and learning about real estate effortlessly.
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={18} className="contact-icon" />
                <span>456 HomeGenie Tower, Tech City, India</span>
              </div>
              <div className="contact-item">
                <Mail size={18} className="contact-icon" />
                <a href="mailto:support@homegenie.com" className="contact-link">
                  support@homegenie.com
                </a>
              </div>
              <div className="contact-item">
                <Phone size={18} className="contact-icon" />
                <span>+91 9876543210</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-section">
            <h4 className="section-title">Explore</h4>
            <ul className="link-list">
              <FooterLink to="/" label="Home" />
              <FooterLink to="/learn" label="Learn" />
              <FooterLink to="/predict" label="Predict" />
            </ul>
          </div>

          {/* Resources Links */}
          <div className="footer-section">
            <h4 className="section-title">Resources</h4>
            <ul className="link-list">
              <FooterLink to="/about" label="About Us" />
              <FooterLink to="/faq" label="FAQ" />
              <FooterLink to="/contact" label="Contact" />
            </ul>
          </div>

          {/* Stay Connected */}
          <div className="footer-section">
            <h4 className="section-title">Stay Connected</h4>
            <p className="newsletter-text">Subscribe to our newsletter for updates</p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Your email"
                className="newsletter-input"
              />
              <button className="subscribe-button">Subscribe</button>
            </div>
            <h5 className="social-title">Follow Us</h5>
            <div className="social-links">
              <SocialLink icon={<Facebook size={18} />} />
              <SocialLink icon={<Twitter size={18} />} />
              <SocialLink icon={<Instagram size={18} />} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-container">
          <div className="bottom-content">
            <div className="bottom-links">
              <Link to="/about" className="bottom-link">About Us</Link>
              <Link to="/faq" className="bottom-link">FAQ</Link>
              <Link to="/privacy-policy" className="bottom-link">Privacy Policy</Link>
              <Link to="/terms" className="bottom-link">Terms of Service</Link>
              <Link to="/contact" className="bottom-link">Contact Us</Link>
            </div>
            <div className="copyright">
              <span>© {currentYear} HomeGenie. Made with</span>
              <Heart size={14} className="heart-icon" />
              <span>in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Footer Link Component
const FooterLink = ({ to, label }) => (
  <li className="footer-link-item">
    <Link to={to} className="footer-link">
      <ChevronRight size={16} className="link-icon" />
      {label}
    </Link>
  </li>
);

// Social Link Component
const SocialLink = ({ icon }) => (
  <a href="#" className="social-link">
    {icon}
  </a>
);

export default Footer;