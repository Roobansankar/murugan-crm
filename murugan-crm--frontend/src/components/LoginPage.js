import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("admin");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      if (userType === "admin") {
        const { data } = await axios.post(
          // "http://localhost:5002/api/admin/login",
          "http://localhost/murugan/admin/login.php",

          {
            username,
            password,
          }
        );
        console.log("Response data:", data);

        localStorage.setItem("token", data.token);
        localStorage.setItem(
          "currentUser",
          JSON.stringify({
            type: "admin",
            username: data.admin.username,
            id: data.admin.id,
          })
        );

        navigate("/admin/dashboard");
      } else {
        const { data } = await axios.post(
          // "http://localhost:5002/api/workers/login",
          "http://localhost/murugan/worker/login.php",
          {
            username,
            password,
          }
        );

        localStorage.setItem("token", data.token);
        localStorage.setItem(
          "currentUser",
          JSON.stringify({
            type: "worker",
            username: data.worker.username,
            id: data.worker.id,
          })
        );

        // navigate(`/worker/dashboard/${data.worker._id}`);
        // navigate(`/worker/dashboard/${data.worker.id}`);
        navigate(`/worker/quantity/${data.worker.id}`);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Invalid credentials");
    }
  };

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if (currentUser?.type === "admin") {
      navigate("/admin/dashboard");
    } else if (currentUser?.type === "worker") {
      navigate(`/worker/dashboard/${currentUser.id}`);
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 px-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-green-700">
            Murugan Ayurvedic
          </h1>
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setUserType("admin")}
            className={`flex-1 py-2 rounded-md font-medium ${
              userType === "admin"
                ? "bg-green-600 text-white"
                : "border border-gray-300 text-gray-700"
            }`}
          >
            Admin Login
          </button>
          <button
            onClick={() => setUserType("worker")}
            className={`flex-1 py-2 rounded-md font-medium ${
              userType === "worker"
                ? "bg-green-600 text-white"
                : "border border-gray-300 text-gray-700"
            }`}
          >
            Worker Login
          </button>
        </div>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700 mb-1"
            htmlFor="username"
          >
            Username
          </label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={
              userType === "admin" ? "admin" : "Enter worker username"
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="mb-6">
          <label
            className="block text-sm font-medium text-gray-700 mb-1"
            htmlFor="password"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={
              userType === "admin" ? "admin123" : "Enter worker password"
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-md font-semibold"
        >
          Login as {userType === "admin" ? "Admin" : "Worker"}
        </button>
      </div>
    </div>
  );
}
