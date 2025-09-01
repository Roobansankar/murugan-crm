import React from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useParams,
} from "react-router-dom";
import LoginPage from "./components/LoginPage";
import AdminLayout from "./components/AdminLayout";
import BillingPage from "./components/BillingPage";

import { Toaster } from "sonner";
import CreateIDPage from "./components/CreateIDPage";
import Wholesale from "./components/Wholesale";
import WorkerDashboardWrapper from "./components/WorkerDashboardWrapper";
import Retail from "./components/Retail";
import Retaildetails from "./components/Retaildetails";
import WorkerLayout from "./components/WorkerLayout";
import WorkerDashboard from "./components/WorkerDashboard";
import WorkerProductStats from "./components/WorkerProductStats";
import WorkerDetails from "./components/WorkerDetails";
import WorkerQuantity from "./components/WorkerQuantity";
import AdminDashboard from "./components/AdminDashboard";
import AdminWorkerDetails from "./components/AdminWorkerDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import CustomerDetails from "./components/CustomerDetails";
import WorkersTable from "./components/WorkersTable";
import BarcodeCartDemo from "./components/BarcodeCartDemo";
import BasicTable from "./components/BasicTable";

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<LoginPage />} />

        {/* Admin Routes with Nested Layout */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="billing" element={<BillingPage />} />
          <Route path="create-id" element={<CreateIDPage />} />
          <Route path="wholesale" element={<Wholesale />} />
          <Route path="retail" element={<Retail />} />
          <Route path="retaildetails" element={<Retaildetails />} />
          <Route path="worker-bills" element={<WorkerDetails />} />
          <Route path="table" element={<BasicTable />} />
          <Route
            path="worker-details/:id/:name"
            element={<AdminWorkerDetails />}
          />

          <Route path="customer-details" element={<CustomerDetails />} />
          <Route path="worker-detail" element={<WorkersTable />} />
          <Route path="bar" element={<BarcodeCartDemo />} />
        </Route>

        <Route
          path="/worker"
          element={
            <ProtectedRoute role="worker">
              <WorkerLayout />
            </ProtectedRoute>
          }
        >
          <Route path="stats/:id" element={<WorkerDashboard />} />
          <Route path="dashboard/:id" element={<WorkerDashboardWrapper />} />
          <Route path="/worker/quantity/:id" element={<WorkerQuantity />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
