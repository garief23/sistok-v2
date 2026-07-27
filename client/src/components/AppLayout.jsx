import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";

// Same overall shell as the prototype: flex row on desktop (sidebar +
// main), stacked on mobile. Individual pages render inside <Outlet />.
export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100 dark:bg-slate-950">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-y-auto max-h-screen">
        <Navbar />
        <div className="p-6 space-y-6 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
