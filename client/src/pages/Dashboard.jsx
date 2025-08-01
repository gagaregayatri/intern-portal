import React, { useState, useEffect } from "react";
import axios from "axios";

const Dashboard = () => {
  const [intern, setIntern] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/intern")
      .then((res) => setIntern(res.data))
      .catch((err) => {
        console.error("Error fetching intern data:", err);
        
        setIntern({
          name: "Gayatri Gagare",
          referralCode: "gayatri2025",
          donations: 1200,
        });
      });
  }, []);

  return (
    <div>
      <h2>Welcome, {intern.name}</h2>
      <p>Referral Code: {intern.referralCode}</p>
      <p>Total Donations: ₹{intern.donations}</p>

      <h3>Rewards & Unlockables</h3>
      <ul>
        <li>🥉 Bronze Badge - Unlocked at ₹500</li>
        <li>🥈 Silver Badge - Unlocked at ₹1000</li>
        <li>🥇 Gold Badge - Coming Soon</li>
      </ul>
    </div>
  );
};

export default Dashboard;
