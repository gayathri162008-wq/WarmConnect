import { useState } from "react";
import "./Donate.css";
import donateImage from "../assets/donate-support.png";

function Donate() {
  const [formData, setFormData] = useState({
    item: "",
    quantity: "",
    location: "",
    message: "",
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setMessage("");
    setSuccess(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    const token = localStorage.getItem("warmconnectToken");

    if (!token) {
      setMessage("Please login before submitting a donation.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          item: formData.item,
          quantity: Number(formData.quantity),
          location: formData.location,
          description: formData.message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Donation submission failed.");
        return;
      }

      setSuccess(true);
      setMessage("Your donation has been successfully saved!");

      setFormData({
        item: "",
        quantity: "",
        location: "",
        message: "",
      });

    } catch (error) {
      setMessage("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="donate-page">

      <section className="donate-heading">
        <p>SHARE WARMTH 🧣 SPREAD HOPE</p>
        <h1>Give Warmth. Make a Difference.</h1>
        <span>
          Your winter essentials can bring comfort and hope
          to someone who needs them.
        </span>
      </section>

      <section className="donate-container">

        <div className="donate-info">
          <h2>Every Donation Matters</h2>

          <p>
            From blankets to warm clothing, every contribution
            helps communities face the winter with dignity.
          </p>

          <div className="donate-highlight">
            <span>♡</span>
            <div>
              <h3>Share what you can</h3>
              <p>Even a small contribution can make a difference.</p>
            </div>
          </div>

          <div className="donate-highlight">
            <span>✓</span>
            <div>
              <h3>Reach the right people</h3>
              <p>Connect your donation with NGO requirements.</p>
            </div>
          </div>

          <img
            src={donateImage}
            alt="Winter essentials donation"
            className="donate-image"
          />
        </div>

        <div className="donate-form">
          <h2>Donation Details</h2>
          <p>Tell us what you would like to contribute.</p>

          <form onSubmit={handleSubmit}>

            <label>Winter Essential</label>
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

            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              min="1"
              placeholder="Enter quantity"
              value={formData.quantity}
              onChange={handleChange}
              required
            />

            <label>Pickup Location</label>
            <input
              type="text"
              name="location"
              placeholder="Enter your area or location"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <label>Additional Message</label>
            <textarea
              name="message"
              placeholder="Any additional details..."
              rows="3"
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Donation"}
            </button>

            {message && (
              <div className="donation-success">
                <h3>{success ? "Thank you for sharing warmth! ❤️" : "Notice"}</h3>
                <p>{message}</p>
              </div>
            )}

          </form>
        </div>

      </section>
    </div>
  );
}

export default Donate;

