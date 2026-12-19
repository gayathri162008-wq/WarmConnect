
import "./Dashboard.css";

function Dashboard() {
  const stats = [
    { title: "Total Donations", value: "120", icon: "🎁" },
    { title: "Donations Matched", value: "85", icon: "🤝" },
    { title: "Items Delivered", value: "65", icon: "📦" },
    { title: "Active NGO Requests", value: "24", icon: "🏠" },
  ];

  const donations = [
    {
      item: "Blankets",
      quantity: "10",
      ngo: "Hope Foundation",
      status: "Delivered",
      level: "delivered",
    },
    {
      item: "Sweaters",
      quantity: "5",
      ngo: "Helping Hands NGO",
      status: "Matched",
      level: "matched",
    },
    {
      item: "Jackets",
      quantity: "8",
      ngo: "Care & Share Foundation",
      status: "Pending",
      level: "pending",
    },
  ];

  const activities = [
    "Donation Submitted",
    "Match Suggested",
    "NGO Accepted",
    "Items Collected",
    "Delivery Confirmed",
  ];

  return (
    <div className="dashboard-page">

      {/* DASHBOARD HEADING */}

      <section className="dashboard-heading">
        <p>WARMCONNECT OVERVIEW</p>
        <h1>Impact Dashboard</h1>
        <span>
          Every contribution brings warmth to someone in need.
        </span>
      </section>

      {/* STATISTICS */}

      <section className="dashboard-stats">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <span>{stat.icon}</span>
            <div>
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </div>
        ))}
      </section>

      {/* RECENT DONATIONS */}

      <section className="dashboard-content">

        <div className="recent-donations">
          <h2>Recent Donations</h2>
          <p>Track the progress of winter essentials.</p>

          <div className="donation-table">
            <div className="table-header">
              <span>Item</span>
              <span>Quantity</span>
              <span>NGO</span>
              <span>Status</span>
            </div>

            {donations.map((donation, index) => (
              <div className="table-row" key={index}>
                <span>{donation.item}</span>
                <span>{donation.quantity}</span>
                <span>{donation.ngo}</span>
                <span>
                  <b className={`status ${donation.level}`}>
                    {donation.status}
                  </b>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* DONATION TIMELINE */}

        <div className="impact-timeline">
          <h2>Donation Journey</h2>
          <p>From your contribution to its destination.</p>

          <div className="timeline">
            {activities.map((activity, index) => (
              <div className="timeline-item" key={index}>
                <span className="timeline-dot"></span>
                <div>
                  <h3>{activity}</h3>
                  <p>
                    {index === 4
                      ? "Items received by the NGO."
                      : "Your donation is progressing."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

      <p className="dashboard-note">
        Sample dashboard data for demonstration.
      </p>

    </div>
  );
}

export default Dashboard;
