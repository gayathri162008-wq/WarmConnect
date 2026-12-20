import { useState } from "react";
import API_BASE_URL from "../api";
import "./Donate.css";
import donateImage from "../assets/donate-support.png";

function Donate() {
  const [formData, setFormData] = useState({
    item: "",
    quantity: "",
    location: "",
    message: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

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

  function handleImageChange(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));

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
      const donationData = new FormData();

      donationData.append("item", formData.item);
      donationData.append("quantity", Number(formData.quantity));
      donationData.append("location", formData.location);
      donationData.append("description", formData.message);

      if (selectedImage) {
        donationData.append("image", selectedImage);
      }

      const response = await fetch(`${API_BASE_URL}/api/donations`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: donationData,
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

      setSelectedImage(null);
      setImagePreview("");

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

            <label>Donation Image (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            {imagePreview && (
              <div>
                <img
                  src={imagePreview}
                  alt="Donation preview"
                  style={{
                    width: "150px",
                    height: "120px",
                    objectFit: "cover",
                    marginTop: "10px",
                    borderRadius: "8px",
                  }}
                />
              </div>
            )}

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