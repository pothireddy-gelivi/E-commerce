import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useOrderStore } from "../store/orderStore";
import { useAuthStore } from "../store/authStore";

export default function Orders() {
  const navigate = useNavigate();
  const { orders, fetchOrders, isLoading } = useOrderStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchOrders();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading orders...</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      processing: "bg-blue-100 text-blue-800",
      shipped: "bg-purple-100 text-purple-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: "⏳",
      processing: "⚙️",
      shipped: "🚚",
      delivered: "✓",
      cancelled: "✗",
    };
    return icons[status] || "❓";
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Order History</h1>
          <Link to="/products" className="btn-primary">
            Continue Shopping
          </Link>
        </div>

        {!orders || orders.length === 0 ? (
          <div className="card p-12 text-center">
            <p className="text-xl text-gray-600 mb-6">No orders yet</p>
            <Link to="/products" className="btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="card p-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
                  {/* Order ID */}
                  <div>
                    <p className="text-gray-600 text-sm">Order ID</p>
                    <p className="font-mono text-sm truncate">
                      #{order._id.slice(-8)}
                    </p>
                  </div>

                  {/* Order Date */}
                  <div>
                    <p className="text-gray-600 text-sm">Date</p>
                    <p className="font-semibold">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Status */}
                  <div>
                    <p className="text-gray-600 text-sm">Status</p>
                    <div
                      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}
                    >
                      <span className="mr-1">
                        {getStatusIcon(order.status)}
                      </span>
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </div>
                  </div>

                  {/* Items Count */}
                  <div>
                    <p className="text-gray-600 text-sm">Items</p>
                    <p className="font-semibold">
                      {order.items.length}{" "}
                      {order.items.length === 1 ? "item" : "items"}
                    </p>
                  </div>

                  {/* Total Amount */}
                  <div>
                    <p className="text-gray-600 text-sm">Total</p>
                    <p className="text-xl font-bold text-blue-600">
                      ${order.totalAmount.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Expandable Details */}
                <div className="mt-6 pt-6 border-t">
                  <details className="cursor-pointer">
                    <summary className="font-semibold text-blue-600 hover:underline">
                      View Order Details
                    </summary>

                    <div className="mt-4 space-y-4">
                      {/* Items List */}
                      <div>
                        <h4 className="font-semibold mb-3">Items:</h4>
                        <div className="bg-gray-50 rounded p-4 space-y-2">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between">
                              <span>
                                {item.productId?.name || "Product"} x{" "}
                                {item.quantity}
                              </span>
                              <span className="font-semibold">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Shipping Address */}
                      <div>
                        <h4 className="font-semibold mb-2">
                          Shipping Address:
                        </h4>
                        <div className="bg-gray-50 rounded p-4 text-sm">
                          <p>{order.shippingAddress.fullName}</p>
                          <p>{order.shippingAddress.address}</p>
                          <p>
                            {order.shippingAddress.city},{" "}
                            {order.shippingAddress.zipCode}
                          </p>
                          <p>{order.shippingAddress.phone}</p>
                        </div>
                      </div>

                      {/* Payment Method */}
                      <div>
                        <h4 className="font-semibold mb-2">Payment Method:</h4>
                        <p className="text-gray-600 capitalize">
                          {order.paymentMethod}
                        </p>
                      </div>

                      {/* Order Timeline */}
                      <div>
                        <h4 className="font-semibold mb-2">Timeline:</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex gap-3">
                            <span>📅 Ordered:</span>
                            <span>
                              {new Date(order.createdAt).toLocaleString()}
                            </span>
                          </div>
                          {order.shippedAt && (
                            <div className="flex gap-3">
                              <span>🚚 Shipped:</span>
                              <span>
                                {new Date(order.shippedAt).toLocaleString()}
                              </span>
                            </div>
                          )}
                          {order.deliveredAt && (
                            <div className="flex gap-3">
                              <span>✓ Delivered:</span>
                              <span>
                                {new Date(order.deliveredAt).toLocaleString()}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3 pt-4">
                        {order.status === "pending" && (
                          <button className="btn-secondary px-4 py-2">
                            Cancel Order
                          </button>
                        )}
                        <button className="btn-primary px-4 py-2">
                          Reorder Items
                        </button>
                      </div>
                    </div>
                  </details>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Additional Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6 text-center">
            <p className="text-3xl mb-2">📦</p>
            <h3 className="font-semibold mb-1">Need Help?</h3>
            <Link to="#" className="text-blue-600 hover:underline text-sm">
              Contact Support
            </Link>
          </div>
          <div className="card p-6 text-center">
            <p className="text-3xl mb-2">🚚</p>
            <h3 className="font-semibold mb-1">Track Order</h3>
            <p className="text-sm text-gray-600">Track your shipment</p>
          </div>
          <div className="card p-6 text-center">
            <p className="text-3xl mb-2">↩️</p>
            <h3 className="font-semibold mb-1">Returns</h3>
            <Link to="#" className="text-blue-600 hover:underline text-sm">
              Return Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
