import NavItem from "../atom/NavItem";
import { NAV_ITEMS } from "../../constants/navItems";

const NavBar = () => {
  return (
    <nav className="flex justify-between py-3 px-5">
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.to} to={item.to} icon={item.icon} />
      ))}
    </nav>
  );
};

export default NavBar;
