
import "./About.css";
import aboutImage from "../assets/logo.png";
function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <p>OUR STORY</p>
        <h1>Bringing Warmth.<br />Building Hope.</h1>
        <span>
          Connecting kindness with communities
          that need it the most.
        </span>
      </section>

      <section className="about-intro">
        <div className="about-intro-text">
          <p className="about-tag">WHO WE ARE</p>
          <h2>Every Act of Kindness Matters.</h2>

          <p>
            WarmConnect is a community-driven platform
            designed to connect donors, NGOs and volunteers
            to support people facing winter shortages.
          </p>

          <p>
            We believe that essential winter items such as
            blankets, sweaters and jackets should reach
            the people who need them most.
          </p>
        </div>

        <div className="about-intro-image">
            <img src={aboutImage} alt="Volunteers helping people during a winter relief drive" />
        </div>
      </section>

      <section className="about-mission">

        <div className="mission-card">
          <span>01</span>
          <h2>Our Mission</h2>
          <p>
            To make winter support accessible by connecting
            generous donors with communities in need.
          </p>
        </div>

        <div className="mission-card">
          <span>02</span>
          <h2>Our Vision</h2>
          <p>
            To build a caring community where everyone
            can contribute towards a warmer and safer winter.
          </p>
        </div>

      </section>

      <section className="about-difference">
        <p className="about-tag">WHY WARMCONNECT</p>
        <h2>Making Support Meaningful.</h2>

        <div className="difference-grid">

          <div className="difference-card">
            <h3>Community First</h3>
            <p>
              Bringing donors, NGOs and volunteers together
              on one platform.
            </p>
          </div>

          <div className="difference-card">
            <h3>Need-Based Support</h3>
            <p>
              Helping donors discover winter essentials
              requested by communities.
            </p>
          </div>

          <div className="difference-card">
            <h3>Easy Connections</h3>
            <p>
              Making it easier to discover requirements
              and participate in community support.
            </p>
          </div>

        </div>
      </section>

      <section className="about-bottom">
        <h2>Small Acts. Warmer Winters.</h2>
        <p>
          Every contribution can help create a little more warmth.
        </p>
      </section>

    </div>
  );
}

export default About;
