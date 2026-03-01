import { NavLink } from "react-router";

const NavItem = ({ to, icon }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-3xl ${isActive ? "text-blue-500" : "text-gray-500/60"}`
      }
    >
      {icon}
    </NavLink>
  );
};

export default NavItem;
