
import API from "../axios";
import { X } from "lucide-react";
import React, { useEffect, useState } from "react";

const MyOrder = ({ onClose }) => {
  const [userOrder, setUserOrder] = useState([]);
  const [loading, setLoading] = useState(true);

  const getUserOrders = async () => {
    try {
      const accessToken = localStorage.getItem("accessToken");

      const res = await API.get("/api/v1/orders/myorder", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (res.data.success) {
        setUserOrder(res.data.orders || []);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserOrders();
  }, []);

  return (
    <div className="mx-auto mt-4 w-full max-w-4xl rounded-lg border border-gray-800 bg-gray-900 p-4 sm:p-6">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between border-b border-gray-700 pb-4">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Order History
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            Track and manage your past orders
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-white"
          >
            <X size={22} />
          </button>
        )}
      </div>

      {/* Loading */}
      {loading ? (
        <p className="py-10 text-center text-gray-400">
          Loading orders...
        </p>
      ) : userOrder.length === 0 ? (

        /* No Orders */
        <div className="rounded-lg border border-dashed border-gray-700 py-12 text-center">
          <div className="mb-3 text-4xl">📦</div>
          <p className="text-sm text-gray-400">
            No orders found for this user.
          </p>
        </div>

      ) : (

        /* Orders List - Normal Page Scrolling */
        <div className="flex flex-col gap-4">

          {userOrder.map((order) => (
            <div
              key={order._id}
              className="rounded-lg border border-gray-700 bg-gray-950 p-4 sm:p-5"
            >

              {/* Order Header */}
              <div className="flex items-start justify-between gap-3 border-b border-gray-800 pb-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">
                    Order ID
                  </p>

                  <p className="mt-1 break-all font-mono text-xs text-gray-400">
                    #{order._id}
                  </p>

                  <p className="mt-2 text-sm text-gray-400">
                    Amount:{" "}
                    <span className="font-semibold text-white">
                      {order.currency || "INR"}{" "}
                      {Number(order.amount || 0).toFixed(2)}
                    </span>
                  </p>
                </div>

                {/* Status */}
                <span
                  className={`shrink-0 rounded-md px-3 py-1 text-xs font-semibold text-white ${
                    order.status === "Paid" || !order.status
                      ? "bg-emerald-600"
                      : order.status === "Failed"
                        ? "bg-rose-600"
                        : "bg-amber-600"
                  }`}
                >
                  {order.status || "Paid"}
                </span>
              </div>

              {/* User Details */}
              <div className="space-y-2 py-3 text-sm">
                <p className="break-all text-gray-400">
                  User:{" "}
                  <span className="text-gray-200">
                    {order.user?.firstName || "Rohit"}{" "}
                    {order.user?.lastName || "Singh"}
                  </span>
                </p>

                <p className="break-all text-gray-400">
                  Email:{" "}
                  <span className="text-gray-200">
                    {order.user?.email ||
                      "rohitsingh280504@gmail.com"}
                  </span>
                </p>
              </div>

              {/* Products */}
              <div className="border-t border-gray-800 pt-3">
                <p className="mb-3 text-sm font-semibold text-gray-300">
                  Items ({order.products?.length || 0})
                </p>

                <div className="flex flex-col gap-2">
                  {order.products?.map((product, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-lg border border-gray-800 bg-gray-900 p-2"
                    >
                      <img
                        className="h-12 w-12 shrink-0 rounded-md object-cover"
                        src={
                          product.productId?.productImg?.[0]?.url ||
                          "/placeholder.png"
                        }
                        alt={
                          product.productId?.productName || "Product"
                        }
                      />

                      <p className="text-sm font-medium text-gray-200">
                        {product.productId?.productName ||
                          "Unnamed Product"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default MyOrder;
