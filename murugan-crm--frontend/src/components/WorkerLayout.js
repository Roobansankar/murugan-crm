// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate, Link } from "react-router-dom";
// import { LayoutDashboard, CreditCard, LogOut, Menu, X } from "lucide-react";
// import { Outlet } from "react-router-dom";

// function WorkerLayout() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
//   const workerId = currentUser?.id;

//   const sidebarItems = [
//     {
//       title: "Dashboard",
//       href: `/worker/stats/${workerId}`,
//       icon: LayoutDashboard,
//     },

//     {
//       title: "WorkerBilling",
//       href: `/worker/dashboard/${workerId}`,
//       icon: CreditCard,
//     },

//     {
//       title: "WorkerQuantity",
//       href: `/worker/quantity/${workerId}`,
//       icon: CreditCard,
//     },
//   ];

//   useEffect(() => {
//     const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

//     if (currentUser.type !== "worker") {
//       navigate("/");
//     }
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem("currentUser");
//     localStorage.removeItem("token");
//     navigate("/worker/dashboard/" + workerId.id, { replace: true });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {/* Mobile sidebar overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <div
//         className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-200 ease-in-out ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full"
//         } lg:translate-x-0 lg:static lg:inset-0`}
//       >
//         <div className="flex items-center justify-between h-16 px-6 border-b">
//           <h1 className="text-xl font-bold text-green-700">
//             Murugan Ayurvedic
//           </h1>
//           <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         <nav className="mt-6 px-3">
//           <div className="space-y-1">
//             {sidebarItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = location.pathname === item.href;

//               return (
//                 <Link
//                   key={item.href}
//                   to={item.href}
//                   className={`no-underline flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
//                     isActive
//                       ? "bg-green-100 text-green-700"
//                       : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
//                   }`}
//                   onClick={() => setSidebarOpen(false)}
//                 >
//                   <Icon className="mr-3 h-5 w-5" />
//                   {item.title}
//                 </Link>
//               );
//             })}
//           </div>
//         </nav>

//         <div className="absolute bottom-0 w-full p-3">
//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center justify-start px-3 py-2 text-sm text-gray-700 hover:text-red-600 border rounded-md"
//           >
//             <LogOut className="mr-3 h-4 w-4" />
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Main content */}
//       <div className="flex-1 lg:ml-0">
//         {/* Mobile header */}
//         <div className="lg:hidden bg-white shadow-sm border-b">
//           <div className="flex items-center justify-between h-16 px-4">
//             <button onClick={() => setSidebarOpen(true)}>
//               <Menu className="h-5 w-5" />
//             </button>
//             <h1 className="text-lg font-semibold text-green-700">
//               Admin Panel
//             </h1>
//             <div className="w-10" /> {/* Spacer */}
//           </div>
//         </div>

//         {/* Page content */}
//         {/* <main className="p-6">{children}</main> */}
//         <main className="p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }

// export default WorkerLayout;

import React, { useEffect, useState } from "react";
import {
  useLocation,
  useNavigate,
  Link,
  Outlet,
  useParams,
} from "react-router-dom";
import {
  LayoutDashboard,
  CreditCard,
  ShoppingCart,
  ListOrdered,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import axios from "axios";

function WorkerLayout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const workerId = currentUser?.id;
  const [workerName, setWorkerName] = useState("");

  const API_WORKERS = "http://localhost/murugan/worker/get_all.php";

  // Fetch worker name by ID
  const fetchWorkerName = async () => {
    try {
      const res = await axios.get(API_WORKERS);
      const workers = res.data;

      const worker = workers.find((w) => w.id === id);
      if (worker) {
        setWorkerName(worker.username);
      } else {
        setWorkerName("Unknown");
      }
    } catch (error) {
      console.error("Failed to fetch worker name:", error);
      setWorkerName("Unknown");
    }
  };

  useEffect(() => {
    fetchWorkerName();
    // fetchBills();
  }, [id]);

  const sidebarItems = [
    {
      // title: "Dashboard",
      // href: `/worker/stats/${workerId}`,
      // icon: LayoutDashboard,
      title: "Dashboard",
      href: `/worker/quantity/${workerId}`,
      icon: ListOrdered,
    },
    {
      title: "Worker Billing",
      href: `/worker/dashboard/${workerId}`,
      icon: ShoppingCart,
    },
    {
      // title: "Worker Quantity",
      // href: `/worker/quantity/${workerId}`,
      // icon: ListOrdered,
      title: "Cart worker stats",
      href: `/worker/stats/${workerId}`,
      icon: LayoutDashboard,
    },
  ];

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if (currentUser.type !== "worker") {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
    navigate("/worker/dashboard/" + workerId.id, { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-40 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-64"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b">
          <h1 className="text-xl font-bold text-green-700">
            Murugan Ayurvedic
          </h1>
          {/* <button onClick={() => setSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </button> */}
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
                  onClick={() => setSidebarOpen(false)}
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

      {/* Main content */}
      <div
        className={`flex-1 transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-0"
        }`}
      >
        {/* Top navbar (always visible) */}
        <div className="bg-white shadow-sm border-b sticky top-0 z-30">
          <div className="flex items-center justify-between h-16 px-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu className="h-5 w-5 text-gray-800" />
            </button>
            <h1 className="text-lg font-semibold text-green-700">
              Worker Panel - {id} {workerName && `(${workerName})`}
            </h1>
            <div className="w-10" /> {/* Spacer */}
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

export default WorkerLayout;
