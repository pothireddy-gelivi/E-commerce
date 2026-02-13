import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Profile() {
  const navigate = useNavigate();
  const { user, updateProfile, isLoading, logout } = useAuthStore();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name required";
    if (!formData.email.trim() || !formData.email.includes("@"))
      newErrors.email = "Valid email required";
    if (!formData.phone.trim()) newErrors.phone = "Phone required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const success = await updateProfile({
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
    });

    if (success) {
      setSuccessMessage("Profile updated successfully!");
      setEditMode(false);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen py-12">
      <div className="container-custom max-w-2xl">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>

        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded text-green-700">
            {successMessage}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile Sidebar */}
          <div className="md:col-span-1">
            <div className="card p-6 text-center sticky top-20">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👤</span>
              </div>
              <h2 className="text-xl font-bold mb-1">{user.name}</h2>
              <p className="text-gray-600 text-sm mb-6">{user.email}</p>

              <div className="space-y-3">
                <button
                  onClick={() => setEditMode(!editMode)}
                  className="w-full btn-primary py-2"
                >
                  {editMode ? "Cancel" : "Edit Profile"}
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full btn-secondary py-2"
                >
                  Logout
                </button>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 pt-8 border-t space-y-4">
                <div>
                  <p className="text-gray-600 text-sm">Member Since</p>
                  <p className="font-semibold">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Account Status</p>
                  <p className="font-semibold text-green-600">Active</p>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="md:col-span-2">
            {editMode ? (
              // Edit Form
              <form onSubmit={handleSubmit} className="card p-6 space-y-6">
                <h2 className="text-2xl font-bold">Edit Profile</h2>

                <div>
                  <label className="block font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                  <p className="text-gray-600 text-sm mt-1">
                    Email cannot be changed
                  </p>
                </div>

                <div>
                  <label className="block font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg ${
                      errors.phone ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block font-medium mb-2">Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="Your shipping address"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-primary py-3 disabled:opacity-50"
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </button>
              </form>
            ) : (
              // Profile Details
              <>
                {/* Personal Information */}
                <div className="card p-6 mb-6">
                  <h2 className="text-2xl font-bold mb-6">
                    Personal Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-gray-600 text-sm">Full Name</p>
                      <p className="font-semibold text-lg">{user.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Email Address</p>
                      <p className="font-semibold text-lg">{user.email}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-gray-600 text-sm">Phone Number</p>
                      <p className="font-semibold text-lg">
                        {user.phone || "Not provided"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="card p-6">
                  <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
                  {user.address ? (
                    <div className="bg-gray-50 p-4 rounded border border-gray-200">
                      <p className="font-semibold mb-2">Default Address:</p>
                      <p className="text-gray-700">{user.address}</p>
                    </div>
                  ) : (
                    <p className="text-gray-600">
                      No shipping address added yet
                    </p>
                  )}
                </div>

                {/* Security Section */}
                <div className="card p-6 mt-6">
                  <h2 className="text-2xl font-bold mb-6">Security</h2>
                  <button className="text-blue-600 hover:underline">
                    Change Password
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
