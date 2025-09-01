import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard,
  CreditCard,
  UserPlus,
  Package,
  ShoppingCart,
  Users,
  UserCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { Outlet } from "react-router-dom";

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard, //
  },
  {
    title: "Wholesale Billing",
    href: "/admin/billing",
    icon: CreditCard, //
  },
  {
    title: "Create ID",
    href: "/admin/create-id",
    icon: UserPlus, //
  },
  {
    title: "Product Management",
    href: "/admin/wholesale",
    icon: Package, //
  },
  {
    title: "Retail Billing",
    href: "/admin/retail",
    icon: ShoppingCart,
  },
  {
    title: "Retail Details",
    href: "/admin/retaildetails",
    icon: ShoppingCart,
  },
  {
    title: "Worker Bills",
    href: "/admin/worker-bills",
    icon: Users,
  },

  {
    title: "Workers Detail",
    href: "/admin/worker-detail",
    icon: Users,
  },

  {
    title: "Customer Details",
    href: "/admin/customer-details",
    icon: UserCircle, // 👤 Better icon for customer profiles
  },
  // {
  //   title: "Table",
  //   href: "/admin/table",
  //   icon: Users,
  // },
];
function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true); // Default: open

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if (currentUser.type !== "admin") {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-lg z-40 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-64"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b">
          <h1 className="text-xl font-bold text-green-700">
            Murugan Ayurvedic
          </h1>
        </div>

        <nav className="mt-6 px-3 overflow-y-auto h-[calc(100vh-130px)]">
          <div className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`no-underline flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? "bg-green-100 text-green-700"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      // Only close if screen < lg
                      setSidebarOpen(false);
                    }
                  }}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.title}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="absolute bottom-0 w-full p-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-start px-3 py-2 text-sm text-gray-700 hover:text-red-600 border rounded-md"
          >
            <LogOut className="mr-3 h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div
        className={`flex-1 transition-all duration-300 ease-in-out ${
          sidebarOpen ? "ml-64" : "ml-0"
        }`}
      >
        {/* Sticky Top Navbar */}
        <div className="bg-white shadow-sm border-b sticky top-0 z-30">
          <div className="flex items-center justify-between h-16 px-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu className="h-6 w-6 text-gray-800" />
            </button>
            <h1 className="text-lg font-semibold text-green-700">
              Admin Panel
            </h1>
            <div className="w-6" /> {/* Spacer */}
          </div>
        </div>

        {/* Page content */}
        <main className="p-6 min-h-screen bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
