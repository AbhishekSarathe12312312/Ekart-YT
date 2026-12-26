import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import API from "../axios";
import { toast } from "react-toastify";
import { setCart } from "../redux/productSlice";

const SingleProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Active image index track karne ke liye state
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { products } = useSelector((store) => store.product);
  const product = products.find((item) => item._id === id);

  const handleDecrease = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const addToCart = async (productId) => {
    // 1. Function execution ke time token fetch karein
    const accessToken = localStorage.getItem("accessToken");

    // 2. Auth Guard Check: Token na hone par login page redirect karein
    if (!accessToken) {
      toast.warning("Please login to add items to cart");
      return navigate("/login");
    }

    try {
      const res = await API.post(
        "/api/v1/cart/add",
        { productId, quantity },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (res.data.success) {
        toast.success("Product added to cart");
        dispatch(setCart(res.data.cart));
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Failed to add product to cart",
      );
    }
  };

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <h1 className="text-2xl font-bold text-gray-700">Product not found</h1>
      </div>
    );
  }

  return (
    <div className="bg-gray-950 h-[530px]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Product Container */}
        <div className="overflow-hidden rounded border border-gray-800 bg-gray-900 shadow-xl">
          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 md:gap-7 md:p-8">
            {/* LEFT SIDE */}
            <div className="flex flex-col gap-2.5">
              {/* Main Image */}
              <div className="group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg border border-gray-800 bg-gray-950 md:h-[304px]">
                <img
                  src={product.productImg?.[activeImageIdx]?.url}
                  alt={`${product.productName} ${activeImageIdx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Thumbnails */}
              <div className="flex flex-wrap gap-1.5">
                {product.productImg?.map((img, idx) => (
                  <button
                    key={img._id || idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`h-12 w-12 overflow-hidden rounded-md border bg-gray-950 transition-all ${
                      activeImageIdx === idx
                        ? "border-blue-500 ring-2 ring-blue-500/30"
                        : "border-gray-800 hover:border-gray-600"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={`Thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex flex-col justify-between py-1">
              <div>
                {/* Category & Brand */}
                <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-400">
                    {product.category}
                  </span>

                  <span className="rounded-full border border-gray-700 bg-gray-800 px-2 py-0.5 text-[10px] font-medium text-gray-400">
                    {product.brand}
                  </span>
                </div>

                {/* Product Name */}
                <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl lg:text-2xl">
                  {product.productName}
                </h1>

                {/* Price */}
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="text-xl font-extrabold tracking-tight text-white md:text-2xl">
                    ₹{product.productPrice}
                  </span>

                  <span className="rounded-md border border-green-500/20 bg-green-500/10 px-2 py-0.5 text-[10px] font-medium text-green-400">
                    In Stock
                  </span>
                </div>

                {/* Description */}
                <div className="mt-4 border-t border-gray-800 pt-3">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-gray-300">
                    Description
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                    {product.productDesc}
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="mt-5 border-t border-gray-800 pt-3">
                {/* Quantity */}
                <div className="flex items-center justify-between sm:justify-start sm:gap-6">
                  <label className="text-xs font-medium text-gray-300">
                    Quantity
                  </label>

                  <div className="flex items-center overflow-hidden rounded-md border border-gray-700 bg-gray-800">
                    <button
                      type="button"
                      onClick={handleDecrease}
                      className="px-2.5 py-1 font-bold text-gray-400 hover:bg-gray-700 hover:text-white"
                    >
                      −
                    </button>

                    <input
                      type="number"
                      value={quantity}
                      readOnly
                      className="w-9 border-none bg-transparent text-center text-xs font-semibold text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />

                    <button
                      type="button"
                      onClick={handleIncrease}
                      className="px-2.5 py-1 font-bold text-gray-400 hover:bg-gray-700 hover:text-white"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Add To Cart Button */}
                <button
                  onClick={() => addToCart(product._id)}
                  className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="h-3.5 w-3.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974a1.125 1.125 0 011.119 1.007z"
                    />
                  </svg>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
