import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">SHARE WARMTH • SPREAD HOPE</p>

          <h1>
            A Little Warmth
            <br />
            Can Change a Life.
          </h1>

          <p className="hero-description">
            Connect winter essentials with people who need them.
            Together, we can make every winter a little warmer.
          </p>

          <div className="hero-buttons">
            <Link to="/donate" className="donate-btn">
              Donate Now
            </Link>

            <Link to="/find-help" className="help-btn">
              Find Help
            </Link>
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="section-heading">
          <p className="section-tag">WHY WARMCONNECT?</p>
          <h2>More Than Just a Donation</h2>
          <p>
            We bring people together to make winter support
            more accessible, transparent and meaningful.
          </p>
        </div>

        <div className="why-content">
          <div>
            <h3>Verified NGO Connections</h3>
            <p>Connect donations with registered and verified organisations.</p>
          </div>

          <div>
            <h3>Smart Need Matching</h3>
            <p>Match available winter essentials with actual community needs.</p>
          </div>

          <div>
            <h3>Transparent Tracking</h3>
            <p>Follow donations from submission to confirmed delivery.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;