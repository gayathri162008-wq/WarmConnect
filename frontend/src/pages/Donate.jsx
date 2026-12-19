
// import "./Donate.css";
// import donateImage from "../assets/donate-support.png";
// function Donate() {
//   return (
//     <div className="donate-page">

//       <section className="donate-heading">
//         <p>SHARE WARMTH 🧣 SPREAD HOPE</p>
//         <h1>Give Warmth. Make a Difference.</h1>
//         <span>
//           Your winter essentials can bring comfort and hope
//           to someone who needs them.
//         </span>
//       </section>

//       <section className="donate-container">

//         <div className="donate-info">
//           <h2>Every Donation Matters</h2>
//           <p>
//             From blankets to warm clothing, every contribution
//             helps communities face the winter with dignity.
//           </p>

//           <div className="donate-highlight">
//             <span>♡</span>
//             <div>
//               <h3>Share what you can</h3>
//               <p>Even a small contribution can make a difference.</p>
//             </div>
//           </div>

//           <div className="donate-highlight">
//             <span>✓</span>
//             <div>
//               <h3>Reach the right people</h3>
//               <p>Connect your donation with NGO requirements.</p>
//             </div>
//           </div>
//           <img
//   src={donateImage}
//   alt="Winter essentials donation"
//   className="donate-image"
// />
//         </div>

//         <div className="donate-form">
//           <h2>Donation Details</h2>
//           <p>Tell us what you would like to contribute.</p>

//           <form>
//             <label>Your Name</label>
//             <input type="text" placeholder="Enter your name" />

//             <label>Email Address</label>
//             <input type="email" placeholder="Enter your email" />

//             <label>Winter Essential</label>
//             <select>
//               <option value="">Select an item</option>
//               <option>Blankets</option>
//               <option>Sweaters</option>
//               <option>Jackets</option>
//               <option>Winter Kits</option>
//               <option>Other</option>
//             </select>

//             <label>Quantity</label>
//             <input type="number" min="1" placeholder="Enter quantity" />

//             <label>Pickup Location</label>
//             <input type="text" placeholder="Enter your area or location" />

//             <label>Additional Message</label>
//             <textarea placeholder="Any additional details..." rows="3"></textarea>

//             <button type="button">Continue Donation</button>
//           </form>
//         </div>

//       </section>
//     </div>
//   );
// }

// export default Donate;

import { useState } from "react";
import "./Donate.css";
import donateImage from "../assets/donate-support.png";

function Donate() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    item: "",
    quantity: "",
    location: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);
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

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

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

            <button type="submit">
              Submit Donation
            </button>

            {submitted && (
              <div className="donation-success">
                <h3>Thank you for sharing warmth! ❤️</h3>

                <p>Your donation details have been submitted in this demo.</p>

                <p><strong>Name:</strong> {formData.name}</p>
                <p><strong>Item:</strong> {formData.item}</p>
                <p><strong>Quantity:</strong> {formData.quantity}</p>
                <p><strong>Pickup:</strong> {formData.location}</p>

                <p className="demo-note">
                  This is a frontend demonstration. Your donation
                  has not yet been saved to the database.
                </p>
              </div>
            )}

          </form>
        </div>

      </section>
    </div>
  );
}

export default Donate;

