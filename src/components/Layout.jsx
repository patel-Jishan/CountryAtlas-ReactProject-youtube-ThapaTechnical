import { Outlet } from "react-router-dom";
import { Headers } from "../components/UI/Headers";
import { Footers } from "../components/UI/Footer";

export const AppLayout = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      
      <Headers />

      {/* Page Content */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
        <Outlet />
      </main>

      <Footers />
    </div>
  );
};
