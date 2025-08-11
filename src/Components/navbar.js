import "../Styles/Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  // Array of nav items
  const navItems = [
    { path: "/student-profile", label: "Student Profile" },
    { path: "/payments", label: "Payments" },
    { path: "/transport", label: "Transport" },
    { path: "/academics", label: "Academics" },
    { path: "/alerts", label: "Alerts" },
    { path: "/history", label: "History" },
    { path: "/roomallotmemt", label: "Room Allotment" },
    { path: "/issueforms", label: "IssueForms" },
    { path: "/certificates", label: "Certificates" },  
  ];

  return (
    <nav className="w-100">
      <ul className="nav nav-tabs px-2 py-2 bg-light rounded shadow-sm ">
        {navItems.map((item, index) => (
          <li className="nav-item" key={index}>
            <NavLink to={item.path} className="nav-link">
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
