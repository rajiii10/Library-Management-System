function Dashboard() {
  return (
    <div className="dashboard page-container">
      <h2>📊 Library Dashboard</h2>

      <p>Welcome to the Library Management System</p>

      <div className="dashboard-cards">

        <div className="card">
          <h3>📖 Books</h3>
          <p>Manage library books</p>
        </div>

        <div className="card">
          <h3>👥 Members</h3>
          <p>Manage library members</p>
        </div>

        <div className="card">
          <h3>🔄 Borrow</h3>
          <p>Manage issued books</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;