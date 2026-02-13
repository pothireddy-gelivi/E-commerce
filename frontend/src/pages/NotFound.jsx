import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-2xl font-semibold text-gray-700 mb-2">
          Page Not Found
        </p>
        <p className="text-gray-600 mb-8">
          Sorry, the page you're looking for doesn't exist.
        </p>

        <div className="space-y-4">
          <Link to="/" className="block">
            <button className="btn-primary px-8 py-3">Go to Home</button>
          </Link>
          <Link to="/products" className="block">
            <button className="btn-secondary px-8 py-3">Browse Products</button>
          </Link>
        </div>

        {/* Illustration */}
        <div className="mt-12 text-7xl">🔍 📭</div>
      </div>
    </div>
  );
}
