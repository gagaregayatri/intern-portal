import React from "react";

const Leaderboard = () => {
  const leaderboardData = [
    { name: "Gayatri Gagare", donations: 1200 },
    { name: "Riya Shah", donations: 1100 },
    { name: "Arjun Mehta", donations: 900 },
  ];

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h2>Leaderboard</h2>
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Donations (₹)</th>
          </tr>
        </thead>
        <tbody>
          {leaderboardData.map((user, idx) => (
            <tr key={idx}>
              <td>{user.name}</td>
              <td>{user.donations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;
