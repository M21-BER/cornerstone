function Verticals() {
  return (
    <section className="verticals-section">
      <div className="container">
        <div className="section-title-area text-center">
          <span className="section-badge">Strategic Pillars</span>
          <h2 className="section-title">Core Strategic Verticals</h2>
          <div className="title-underline"></div>
        </div>

        <div className="verticals-grid">
          {/* Vertical 1 */}
          <div className="vertical-card">
            <div
              className="vertical-card-bg"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600&auto=format&fit=crop')",
              }}
            ></div>

            <div className="vertical-content">
              <div className="vertical-icon">
                <i className="fa-solid fa-warehouse"></i>
              </div>

              <h3 className="vertical-card-title">Local Supply Enhancements</h3>

              <p className="vertical-card-desc">
                Stabilizing domestic markets through direct, end-to-end material
                delivery networks.
              </p>

              <a href="#services" className="vertical-link">
                Learn More <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* Vertical 2 */}
          <div className="vertical-card">
            <div
              className="vertical-card-bg"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1522441815192-d9f240683b66?q=80&w=600&auto=format&fit=crop')",
              }}
            ></div>

            <div className="vertical-content">
              <div className="vertical-icon">
                <i className="fa-solid fa-ship"></i>
              </div>

              <h3 className="vertical-card-title">
                Import Strategy Development
              </h3>

              <p className="vertical-card-desc">
                Establishing untethered, direct source-relationships with global
                producers across China, the UAE, and strategic corridors.
              </p>

              <a href="#services" className="vertical-link">
                Learn More <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* Vertical 3 */}
          <div className="vertical-card">
            <div
              className="vertical-card-bg"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop')",
              }}
            ></div>

            <div className="vertical-content">
              <div className="vertical-icon">
                <i className="fa-solid fa-seedling"></i>
              </div>

              <h3 className="vertical-card-title">Export Growth Strategies</h3>

              <p className="vertical-card-desc">
                Injecting ultra-premium Ethiopian agricultural and commodity
                outputs into end-user international retail spaces.
              </p>

              <a href="#services" className="vertical-link">
                Learn More <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* Vertical 4 */}
          <div className="vertical-card">
            <div
              className="vertical-card-bg"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=600&auto=format&fit=crop')",
              }}
            ></div>

            <div className="vertical-content">
              <div className="vertical-icon">
                <i className="fa-solid fa-plane-departure"></i>
              </div>

              <h3 className="vertical-card-title">
                Logistics &amp; Multi-Modal Chains
              </h3>

              <p className="vertical-card-desc">
                Resolving continental transit vulnerabilities through massive,
                owned maritime and aviation capital investments.
              </p>

              <a href="#services" className="vertical-link">
                Learn More <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* Vertical 5 */}
          <div className="vertical-card">
            <div
              className="vertical-card-bg"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop')",
              }}
            ></div>

            <div className="vertical-content">
              <div className="vertical-icon">
                <i className="fa-solid fa-gears"></i>
              </div>

              <h3 className="vertical-card-title">Industrial Manufacturing</h3>

              <p className="vertical-card-desc">
                Progressing into self-reliant chemical, electrical, and polymer
                production to mitigate foreign currency deficits.
              </p>

              <a href="#services" className="vertical-link">
                Learn More <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Verticals;
