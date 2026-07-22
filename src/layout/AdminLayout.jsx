import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";

const AdminLayout = () => {
  return (
    <div className="relative bg-col-3 dark:bg-dark-2">
      <Sidebar />
      <Outlet />
    </div>
  );
};

export default AdminLayout;
