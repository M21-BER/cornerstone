function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-title-area text-center">
          <span className="section-badge badge-light">
            Operational Portfolio
          </span>
          <h2 className="section-title text-white">
            Integrated Logistics & Trade Services
          </h2>
          <div className="title-underline underline-light"></div>
        </div>

        <div className="services-wrapper">
          <div className="services-decor-side">
            <div className="decor-image-card">
              <div className="decor-image-overlay"></div>

              <div className="decor-content">
                <h3>Sovereign Transit Capabilities</h3>

                <p>
                  We deploy dedicated transport networks by air, sea, and land
                  to guarantee steady material pathways.
                </p>

                <div className="allocation-badge">
                  <span className="badge-num">3 Billion Birr</span>
                  <span className="badge-txt">
                    Capital Infrastructure Allocation
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Accordion Panel Component */}
          <div className="services-accordion-side">
            {/* Accordion 1 */}
            <div className="accordion-item active">
              <button className="accordion-header">
                <span className="acc-num">01</span>
                <span className="acc-title">
                  Global Import Sourcing &amp; Direct Procurement
                </span>
                <span className="acc-chevron">
                  <i className="fa-solid fa-chevron-down"></i>
                </span>
              </button>

              <div className="accordion-collapse">
                <div className="accordion-body">
                  <p>
                    Migrating away from single-source dependencies to optimize
                    supply chain resilience. We manage direct procurement
                    networks traversing Djibouti, mainland China, and Dubai,
                    facilitating trade finance, letter of credit (L/C)
                    administration, and sovereign compliance protocols.
                  </p>

                  <div className="acc-pills">
                    <span className="acc-pill">
                      <i className="fa-solid fa-shield-halved"></i> Resilient
                      Supply
                    </span>

                    <span className="acc-pill">
                      <i className="fa-solid fa-landmark"></i> Trade Finance
                    </span>

                    <span className="acc-pill">
                      <i className="fa-solid fa-passport"></i> L/C Management
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion 2 */}
            <div className="accordion-item">
              <button className="accordion-header">
                <span className="acc-num">02</span>
                <span className="acc-title">
                  Sovereign Logistics Infrastructure
                </span>
                <span className="acc-chevron">
                  <i className="fa-solid fa-chevron-down"></i>
                </span>
              </button>

              <div className="accordion-collapse">
                <div className="accordion-body">
                  <p>
                    We aggressively address cross-border supply shocks through
                    structured capital deployment into dedicated shipping
                    vessels, strategic heavy-duty trucking fleets, and
                    specialized air cargo solutions—anchored by double-deck
                    Boeing-747 capacity.
                  </p>

                  <div className="acc-pills">
                    <span className="acc-pill">
                      <i className="fa-solid fa-ship"></i> Owned Shipping
                      Vessels
                    </span>

                    <span className="acc-pill">
                      <i className="fa-solid fa-truck-moving"></i> Trucking
                      Fleets
                    </span>

                    <span className="acc-pill">
                      <i className="fa-solid fa-plane"></i> Boeing-747 Air Cargo
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion 3 */}
            <div className="accordion-item">
              <button className="accordion-header">
                <span className="acc-num">03</span>
                <span className="acc-title">
                  Domestic Market Stabilization &amp; Local Supply
                </span>
                <span className="acc-chevron">
                  <i className="fa-solid fa-chevron-down"></i>
                </span>
              </button>

              <div className="accordion-collapse">
                <div className="accordion-body">
                  <p>
                    Partnering intimately with elite domestic industries to
                    generate continuous job growth while guaranteeing steady
                    access to structural materials, finishing elements, and
                    industrial inputs.
                  </p>

                  <div className="acc-pills">
                    <span className="acc-pill">
                      <i className="fa-solid fa-handshake"></i> Industrial
                      Partners
                    </span>

                    <span className="acc-pill">
                      <i className="fa-solid fa-people-roof"></i> Job Growth
                    </span>

                    <span className="acc-pill">
                      <i className="fa-solid fa-cubes-stacked"></i> Steady
                      Materials
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion 4 */}
            <div className="accordion-item">
              <button className="accordion-header">
                <span className="acc-num">04</span>
                <span className="acc-title">
                  Turnkey Supply &amp; Structural Application Services
                </span>
                <span className="acc-chevron">
                  <i className="fa-solid fa-chevron-down"></i>
                </span>
              </button>

              <div className="accordion-collapse">
                <div className="accordion-body">
                  <p>
                    Beyond asset supply, Ovid Trade House delivers specialized
                    on-site implementation teams for technical surface
                    preparation and insulation. This includes high-pressure
                    laminate (HPL) system installations, membrane/cementitious
                    waterproofing configurations, wall putty application, epoxy
                    floor coatings, and weather-resistant architectural paint
                    finishes.
                  </p>

                  <div className="acc-pills">
                    <span className="acc-pill">
                      <i className="fa-solid fa-screwdriver-wrench"></i> On-Site
                      Application
                    </span>

                    <span className="acc-pill">
                      <i className="fa-solid fa-droplet-slash"></i>
                      Waterproofing
                    </span>

                    <span className="acc-pill">
                      <i className="fa-solid fa-paint-roller"></i> Epoxy &amp;
                      Finishes
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End Accordion */}
        </div>
      </div>
    </section>
  );
}

export default Services;
