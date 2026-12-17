import { Link } from "react-router-dom";


function Sidebar() {
  return (
    <div className="sidebar bg-dark text-white min-vh-100 p-3">

      <h3 className="mb-5 fw-bold">
        🛡️ CodeSentinel
      </h3>

      <p className="text-secondary small fw-bold">
        MAIN MENU
      </p>

      <ul className="nav flex-column gap-2">

        <li className="nav-item">
         <Link className="nav-link sidebar-link active" to="/">
  Dashboard
</Link>
        </li>

        <li className="nav-item">
         <Link className="nav-link sidebar-link" to="/projects">
  Projects
</Link>
        </li>

        <li className="nav-item">
         <Link className="nav-link sidebar-link" to="/history">
         ScanHistory</Link>
        </li>

        <li className="nav-item">
         <Link className="nav-link sidebar-link" to="/findings">
         Findings</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link sidebar-link" to="/reports">
          Reports</Link>
        </li>
        
      </ul>

      <hr className="border-secondary my-4" />

      <p className="text-secondary small fw-bold">
        PREFERENCES
      </p>

      <ul className="nav flex-column">
        <li className="nav-item">
         <Link className="nav-link sidebar-link" to="/settings"> <span className="me-2">⚙</span> Settings</Link>
           
          
        </li>
      </ul>

    </div>
  );
}

export default Sidebar;
