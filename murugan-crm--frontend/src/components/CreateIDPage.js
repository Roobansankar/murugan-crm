import React, { useState, useEffect } from "react";
import axios from "axios";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import Swal from "sweetalert2";

export default function CreateIDPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [photoBase64, setPhotoBase64] = useState("");
  const [workers, setWorkers] = useState([]);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const API_BASE = "http://localhost/murugan/worker";

  const fetchWorkers = async () => {
    try {
      const res = await axios.get(`${API_BASE}/get_all.php`);
      console.log("Fetched workers:", res.data);

      if (Array.isArray(res.data)) {
        setWorkers(res.data);
      } else {
        toast.error("Invalid workers data");
        setWorkers([]); // fallback
      }
    } catch (err) {
      console.error("Error fetching workers:", err);
      toast.error("Failed to load workers");
      setWorkers([]); // fallback to avoid map crash
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  const handleCreateID = async () => {
    if (!username || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const res = await axios.post(`${API_BASE}/create.php`, {
        username,
        password,
        phone,
        address,
        photo: photoBase64,
      });

      toast.success(`Worker ID ${res.data.id} created successfully`);
      setUsername("");
      setPassword("");
      setPhone("");
      setAddress("");
      setPhotoBase64("");
      fetchWorkers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error creating worker");
    }
  };

  const handleDeleteWorker = async (workerId) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Do you really want to delete Worker ID ${workerId}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`${API_BASE}/delete.php?id=${workerId}`);
          Swal.fire(
            "Deleted!",
            `Worker ID ${workerId} has been deleted.`,
            "success"
          );
          fetchWorkers();
        } catch (err) {
          Swal.fire("Error!", "Failed to delete worker.", "error");
        }
      }
    });
  };
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoBase64(reader.result); // base64 string
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6 ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-3 ">
        {/* Create Form */}
        <div className="bg-white rounded-xl shadow p-6 space-y-4 ">
          <h2 className="text-xl font-semibold">Create New Worker ID</h2>

          <div className="space-y-2">
            <label htmlFor="username" className="block font-medium text-sm">
              Username
            </label>
            <input
              id="username"
              className="w-full border px-3 py-2 rounded"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block font-medium text-sm">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full border px-3 py-2 rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="block font-medium text-sm">
              Phone Number
            </label>
            <input
              id="phone"
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="address" className="block font-medium text-sm">
              Address
            </label>
            <textarea
              id="address"
              className="w-full border px-3 py-2 rounded"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter address"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="photo" className="block font-medium text-sm">
              Photo
            </label>
            <input
              type="file"
              accept="image/*"
              id="photo"
              className="w-full border px-3 py-2 rounded"
              onChange={handlePhotoChange}
            />
          </div>

          <button
            onClick={handleCreateID}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded"
          >
            Create Worker ID
          </button>
        </div>

        {/* Workers List */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Existing Workers ({workers.length})
          </h2>
          <div className="space-y-3 max-h-90 overflow-y-auto">
            {workers.length > 0 ? (
              workers.map((worker) => (
                <div
                  key={worker.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    {worker.photo && (
                      <img
                        src={worker.photo}
                        alt="photo"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium">{worker.id}</p>
                      <p className="text-sm text-gray-600">
                        Username: {worker.username}
                      </p>
                      <p className="text-xs text-gray-500">
                        Created:{" "}
                        {new Date(worker.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteWorker(worker.id)}
                    className="text-red-600 hover:bg-red-100 rounded-full p-2"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">
                No workers created yet
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
