import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="card overflow-hidden">
      {/* Image */}
      <div className="bg-gray-200 h-48 flex items-center justify-center">
        <span className="text-6xl">📦</span>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <Link to={`/products/${product._id}`} className="hover:text-blue-600">
          <h3 className="text-lg font-semibold mb-2 line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Category */}
        <div className="badge mb-2">{product.category}</div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <span className="text-yellow-400 mr-1">⭐</span>
          <span className="text-sm text-gray-600">
            {product.rating || 0} / 5
          </span>
        </div>

        {/* Price */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </span>
          <span
            className={`text-sm ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <Link
            to={`/products/${product._id}`}
            className="flex-1 btn-secondary text-center"
          >
            View
          </Link>
          <button
            onClick={() => onAddToCart(product._id)}
            disabled={product.stock === 0}
            className="flex-1 btn-primary disabled:opacity-50"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
