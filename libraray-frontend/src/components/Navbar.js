import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>📚 Library Management</h2>

      <div className="nav-links">
        <Link to="/">🏠 Home</Link>
        <Link to="/dashboard">📊 Dashboard</Link>
        <Link to="/books">📖 Books</Link>
        <Link to="/members">👥 Members</Link>
        <Link to="/borrow">🔄 Borrow</Link>
      </div>
    </nav>
  );
}

export default Navbar;