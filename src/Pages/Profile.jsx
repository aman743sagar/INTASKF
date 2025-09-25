import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setUsername(user.username || "");
      setEmail(user.email || "");
      setLoading(false);
    }
  }, [user]);

  const handleUpdate = async () => {
    const updatedData = { name, username, email };
    if (password) updatedData.password = password;

    const res = await updateProfile(updatedData);
    if (res) {
      alert("Profile updated successfully!");
      setPassword("");
      setEditMode(false);
    } else {
      alert("Failed to update profile");
    }
  };

  if (loading) return <p className="p-4">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 flex justify-center items-start p-6">
      <div className="bg-white m-auto p-8 rounded-2xl shadow-xl w-full max-w-lg border border-gray-200">
        
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-md">
            {name ? name.charAt(0).toUpperCase() : "U"}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
            <p className="text-gray-500 text-sm">
              {editMode ? "Edit your details" : "View your account info"}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1 font-medium">Name</label>
            <input
              type="text"
              value={name}
              disabled={!editMode}
              onChange={(e) => setName(e.target.value)}
              className={`border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-400 outline-none transition ${
                !editMode ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""
              }`}
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1 font-medium">Username</label>
            <input
              type="text"
              value={username}
              disabled={!editMode}
              onChange={(e) => setUsername(e.target.value)}
              className={`border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-400 outline-none transition ${
                !editMode ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""
              }`}
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1 font-medium">Email</label>
            <input
              type="email"
              value={email}
              disabled={!editMode}
              onChange={(e) => setEmail(e.target.value)}
              className={`border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-400 outline-none transition ${
                !editMode ? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""
              }`}
            />
          </div>

          {editMode && (
            <div>
              <label className="block text-gray-600 mb-1 font-medium">
                Password (optional)
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-purple-400 outline-none transition"
              />
            </div>
          )}
        </div>

        
        <div className="mt-6 flex gap-3">
          {!editMode ? (
            <button
              onClick={() => setEditMode(true)}
              className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Edit Profile
            </button>
          ) : (
            <>
              <button
                onClick={handleUpdate}
                className="flex-1 bg-green-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-green-700 transition"
              >
                Confirm Update
              </button>
              <button
                onClick={() => setEditMode(false)}
                className="flex-1 bg-gray-400 text-white px-4 py-3 rounded-lg font-medium hover:bg-gray-500 transition"
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
