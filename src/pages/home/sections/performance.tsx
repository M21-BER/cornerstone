function Performance() {
  return (
    <section className="performance-section">
      <div className="container">
        <div className="section-header-compact">
          <span className="compact-label">Market Velocity</span>
          <h2 className="compact-title">Performance Metrics</h2>
        </div>

        <div className="performance-grid" id="counters-grid">
          <div className="counter-card animate-scroll">
            <div className="counter-icon-wrap">
              <i className="fa-solid fa-file-invoice-dollar"></i>
            </div>

            <div
              className="counter-number"
              data-target="157"
              data-suffix=" Billion Birr"
              data-prefix=""
              data-duration="2500"
            >
              0
            </div>

            <div className="counter-label">
              Targeted Import Operations Pipeline
            </div>
          </div>

          <div className="counter-card animate-scroll">
            <div className="counter-icon-wrap">
              <i className="fa-solid fa-truck-ramp-box"></i>
            </div>

            <div
              className="counter-number"
              data-target="54"
              data-suffix=" Billion Birr"
              data-duration="2500"
            >
              0
            </div>

            <div className="counter-label">
              Local Supply Chain Enhancement Target
            </div>
          </div>

          <div className="counter-card animate-scroll">
            <div className="counter-icon-wrap">
              <i className="fa-solid fa-hand-holding-dollar"></i>
            </div>

            <div
              className="counter-number"
              data-target="3"
              data-prefix="$"
              data-suffix=" Million USD"
              data-duration="2500"
            >
              0
            </div>

            <div className="counter-label">
              Annual Export Revenue Trajectory
            </div>
          </div>

          <div className="counter-card animate-scroll">
            <div className="counter-icon-wrap">
              <i className="fa-solid fa-user-tie"></i>
            </div>

            <div
              className="counter-number"
              data-target="100"
              data-suffix="+"
              data-duration="2500"
            >
              0
            </div>

            <div className="counter-label">
              Retained Industry Experts & Logistics Specialists
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Performance;
