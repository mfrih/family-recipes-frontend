import SideBar from "../SideBar/SideBar";
import { Outlet } from "react-router-dom";
import "./LayoutWithSidebar.css";

function LayoutWithSidebar({ isMenuOpen, closeMenu }) {
  return (
    <div className="LayoutWithSidebar">
      <SideBar isOpen={isMenuOpen} onClose={closeMenu} />
      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}

export default LayoutWithSidebar;
