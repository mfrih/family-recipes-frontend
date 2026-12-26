import SideBar from "../SideBar/SideBar";
import { Outlet } from "react-router-dom";
import "./LayoutWithSidebar.css";

function LayoutWithSidebar() {
  return (
    <div className="LayoutWithSidebar">
      <SideBar />
      <Outlet />
    </div>
  );
}

export default LayoutWithSidebar;
