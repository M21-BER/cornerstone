import useThemeStore from "@/store/theme";
import { Moon, Sun } from "lucide-react";

function Navbar() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <>
      <header className="main-header">
        <div className="container header-container">
          <nav className="nav-menu" id="nav-menu">
            <a href="#home" className="nav-item active">
              Home
            </a>
            <a href="#about" className="nav-item">
              About Us
            </a>
            <a href="#services" className="nav-item">
              Logistics & Services
            </a>
            <a href="#portfolio" className="nav-item">
              Materials & Portfolio
            </a>
            <a href="#contact" className="nav-item">
              Partnerships & RFP
            </a>
          </nav>

          <div className="header-actions">
            <a href="#contact" className="btn btn-primary btn-nav-cta">
              Initiate RFP
            </a>

            {/* Theme Toggle Icon in Navbar (Desktop) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleTheme();
              }}
              className="theme-toggle-btn"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--color-bg-primary)",
                border: "1px solid var(--color-card-border)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow:
                  "0 2px 8px rgba(0, 0, 0, 0.1), 0 0 0 0 rgba(42, 96, 211, 0.4)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(0, 0, 0, 0.15), 0 0 0 3px rgba(42, 96, 211, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 2px 8px rgba(0, 0, 0, 0.1), 0 0 0 0 rgba(42, 96, 211, 0.4)";
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = "scale(0.95)";
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                setTimeout(() => {
                  e.currentTarget.style.transform = "scale(1)";
                }, 150);
              }}
            >
              {theme === "dark" ? (
                <Sun size={18} style={{ color: "var(--color-text-primary)" }} />
              ) : (
                <Moon
                  size={18}
                  style={{ color: "var(--color-text-primary)" }}
                />
              )}
            </button>

            <button
              className="hamburger-menu"
              id="hamburger-toggle"
              aria-label="Toggle Menu"
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-nav-overlay" id="mobile-nav-overlay">
        <div className="mobile-nav-content">
          <button className="close-mobile-nav" id="close-mobile-nav">
            &times;
          </button>
          <div className="mobile-logo-container">
            <img
              src="assets/logo1.png"
              alt="Ovid Trade House Logo"
              className="mobile-brand-logo"
            />
          </div>

          {/* Theme Toggle Icon in Mobile Sidebar - ONLY toggles theme */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "32px",
            }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleTheme();
              }}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--color-bg-primary)",
                border: "2px solid var(--color-card-border)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow:
                  "0 4px 12px rgba(0, 0, 0, 0.2), 0 0 0 0 rgba(42, 96, 211, 0.4)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0, 0, 0, 0.25), 0 0 0 3px rgba(42, 96, 211, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(0, 0, 0, 0.2), 0 0 0 0 rgba(42, 96, 211, 0.4)";
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = "scale(0.95)";
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                setTimeout(() => {
                  e.currentTarget.style.transform = "scale(1)";
                }, 150);
              }}
            >
              {theme === "dark" ? (
                <Sun size={22} style={{ color: "var(--color-text-primary)" }} />
              ) : (
                <Moon
                  size={22}
                  style={{ color: "var(--color-text-primary)" }}
                />
              )}
            </button>
          </div>

          <nav className="mobile-nav-menu">
            <a href="#home" className="mobile-nav-item">
              Home
            </a>
            <a href="#about" className="mobile-nav-item">
              About Us
            </a>
            <a href="#services" className="mobile-nav-item">
              Logistics & Services
            </a>
            <a href="#portfolio" className="mobile-nav-item">
              Materials & Portfolio
            </a>
            <a href="#contact" className="mobile-nav-item">
              Partnerships & RFP
            </a>
          </nav>
          <div className="mobile-nav-cta">
            <a href="#contact" className="btn btn-primary w-100 text-center">
              Initiate RFP
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
