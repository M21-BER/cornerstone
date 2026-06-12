import img1 from "@/assets/images/logo1.png";
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top-grid">
        <div className="footer-brand-side">
          {/* Updated Management Team (single person) */}
          <img
            src="file:///C:/Users/te90t/.gemini/antigravity/brain/3dde9f0a-2478-4bb9-998a-ae55dd8e564e/management_team_three_1779967344738.png"
            alt="Management Team"
            className="management-photo"
          />

          <p className="management-desc">
            Our dedicated leadership team, spearheaded by visionary executives
            driving innovation and growth.
          </p>

          <img src={img1} alt="Ovid Logo All White" className="footer-logo" />

          <p className="footer-mission-txt">
            Stabilizing African supply networks, fueling infrastructural
            delivery, and bridging Ethiopian agricultural boutique exports to
            key global retail hubs.
          </p>

          <div className="social-icons">
            <a href="#" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="#" aria-label="Twitter">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
            <a href="#" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="footer-links-column">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Logistics Portfolio</a>
          <a href="#portfolio">Materials Catalog</a>
          <a href="#contact">RFP Form & Contacts</a>
        </div>

        <div className="footer-links-column">
          <h4>Primary Services</h4>
          <a href="#services">Direct Global Procurement</a>
          <a href="#services">Sovereign Logistics Allocation</a>
          <a href="#services">Market Stabilization Supply</a>

          <a
            href="#portfolio"
            // onClick={() => setPortfolioTab(2)}
          >
            Modular Precast Bathroom Pods
          </a>

          <a
            href="#portfolio"
            // onClick={() => setPortfolioTab(3)}
          >
            Agricultural & Specialty Coffee Exports
          </a>
        </div>

        <div className="footer-links-column">
          <h4>Corporate Access</h4>

          <a
            href="https://www.ovidpropertymanagement.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ovid Property Management
          </a>

          <a
            href="https://cpanel.ovid-tradinghouse.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            cPanel Management Portal
          </a>

          <a
            href="https://www.ovid-tradehouse.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Official Group Portal
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p className="copyright-txt">
            &copy; 2026 Ovid Trade House. A Subsidiary of Ovid Holding. All
            Rights Reserved.
          </p>

          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>

            <span className="divider">|</span>

            <a href="#">Terms of Engagement</a>

            <span className="divider">|</span>

            <a
              href="https://cpanel.ovid-tradinghouse.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Admin Login
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
