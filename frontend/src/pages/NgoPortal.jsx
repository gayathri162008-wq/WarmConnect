
import { useState } from "react";
import "./NgoPortal.css";
import donationImage from "../assets/image.png";
function NgoPortal() {
  const [requirements, setRequirements] = useState([]);

  const [formData, setFormData] = useState({
    ngoName: "",
    email: "",
    location: "",
    item: "",
    quantity: "",
    urgency: "",
    neededBy: "",
    description: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newRequirement = {
      ...formData,
      id: Date.now(),
    };

    setRequirements([...requirements, newRequirement]);

    setFormData({
      ngoName: "",
      email: "",
      location: "",
      item: "",
      quantity: "",
      urgency: "",
      neededBy: "",
      description: "",
    });
  }

  return (
    <div className="ngo-page">

      {/* PAGE HEADING */}

      <section className="ngo-heading">
        <p>SUPPORT YOUR COMMUNITY</p>
        <h1>NGO Portal</h1>
        <span>
          Share your community's winter needs and connect
          with people ready to help.
        </span>
      </section>

      {/* NGO REQUIREMENT FORM */}

      <section className="ngo-form-container">

        <div className="ngo-form-info">
          <h2>Publish a Requirement</h2>

          <p>
            Tell donors what your organisation needs.
            Your requirements help connect winter essentials
            with communities that need them.
          </p>

          <div className="ngo-info-point">
            <span>01</span>
            <div>
              <h3>Share your needs</h3>
              <p>List the winter essentials your community requires.</p>
            </div>
          </div>
          <div className="ngo-info-image">
  <img
    src={donationImage}
    alt="Winter essentials being prepared for community donations"
  />
</div>

          <div className="ngo-info-point">
            <span>02</span>
            <div>
              <h3>Set your priority</h3>
              <p>Tell donors how urgent your requirement is.</p>
            </div>
          </div>

          <div className="ngo-info-point">
            <span>03</span>
            <div>
              <h3>Connect with donors</h3>
              <p>Receive support through WarmConnect.</p>
            </div>
          </div>
        </div>

        <div className="ngo-form-card">

          <h2>Requirement Details</h2>
          <p>Enter your organisation's information.</p>

          <form onSubmit={handleSubmit}>

            <label>NGO Name</label>
            <input
              type="text"
              name="ngoName"
              placeholder="Enter organisation name"
              value={formData.ngoName}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter organisation email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Location</label>
            <input
              type="text"
              name="location"
              placeholder="Enter city or area"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <label>Winter Essential Required</label>
            <select
              name="item"
              value={formData.item}
              onChange={handleChange}
              required
            >
              <option value="">Select an item</option>
              <option value="Blankets">Blankets</option>
              <option value="Sweaters">Sweaters</option>
              <option value="Jackets">Jackets</option>
              <option value="Winter Kits">Winter Kits</option>
              <option value="Other">Other</option>
            </select>

            <label>Required Quantity</label>
            <input
              type="number"
              name="quantity"
              min="1"
              placeholder="Enter quantity"
              value={formData.quantity}
              onChange={handleChange}
              required
            />

            <label>Urgency Level</label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              required
            >
              <option value="">Select urgency</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <label>Needed By</label>
            <input
              type="date"
              name="neededBy"
              value={formData.neededBy}
              onChange={handleChange}
            />

            <label>Additional Details</label>
            <textarea
              name="description"
              rows="3"
              placeholder="Describe your community's needs..."
              value={formData.description}
              onChange={handleChange}
            />

            <button type="submit">
              Publish Requirement
            </button>

          </form>

        </div>

      </section>

      {/* PUBLISHED REQUIREMENTS */}

      <section className="published-requirements">

        <div className="published-heading">
          <p>YOUR SUBMISSIONS</p>
          <h2>Published Requirements</h2>
        </div>

        {requirements.length === 0 ? (

          <div className="empty-requirements">
            <span>📋</span>
            <h3>No requirements published yet</h3>
            <p>
              Your submitted winter requirements will appear here.
            </p>
          </div>

        ) : (

          <div className="requirement-grid">

            {requirements.map((requirement) => (

              <div className="requirement-card" key={requirement.id}>

                <span className={`ngo-priority ${requirement.urgency.toLowerCase()}`}>
                  {requirement.urgency} Priority
                </span>

                <h3>{requirement.ngoName}</h3>

                <p>📍 {requirement.location}</p>

                <h4>{requirement.item}</h4>

                <p>Quantity Required: {requirement.quantity}</p>

                {requirement.neededBy && (
                  <p>Needed By: {requirement.neededBy}</p>
                )}

                <p className="requirement-description">
                  {requirement.description}
                </p>

                <p className="ngo-demo-note">
                  Demo submission — pending verification.
                </p>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default NgoPortal;
