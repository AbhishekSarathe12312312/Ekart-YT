import React, { useState } from "react";
import ImageUpload from "../../components/ImageUpload";
import { toast } from "react-toastify";
import API from "../../axios.js";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../../redux/productSlice";

const AddProduct = () => {
  const accessToken = localStorage.getItem("accessToken");
  const dispatch = useDispatch();
  const { products } = useSelector((store) => store.product);

  const [loading, setLoading] = useState(false);

  const [productData, setProductData] = useState({
    productName: "",
    productPrice: "",
    productDesc: "",
    productImg: [],
    brand: "",
    category: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProductData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (productData.productImg.length === 0) {
      toast.error("Please select at least one image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("productName", productData.productName);
      formData.append("productPrice", productData.productPrice);
      formData.append("productDesc", productData.productDesc);
      formData.append("category", productData.category);
      formData.append("brand", productData.brand);

      productData.productImg.forEach((img) => {
        formData.append("files", img);
      });

      const res = await API.post("/api/v1/product/addproduct", formData, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (res.data.success) {
        dispatch(setProducts([...(products || []), res.data.product]));

        toast.success(res.data.message || "Product added successfully");

        setProductData({
          productName: "",
          productPrice: "",
          productDesc: "",
          productImg: [],
          brand: "",
          category: "",
        });
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl rounded-lg border border-gray-800 bg-gray-900 p-3 text-white shadow-lg sm:p-4 lg:p-5">
      {/* HEADER */}
      <div className="mb-4 border-b border-gray-800 pb-2.5">
        <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
          Add Product
        </h1>

        <p className="mt-0.5 text-[10px] text-gray-400 sm:text-xs">
          Enter product details below
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={submitHandler} className="space-y-3">
        {/* PRODUCT NAME */}
        <div>
          <label
            htmlFor="productName"
            className="mb-1 block text-[11px] font-semibold text-gray-300 sm:text-xs"
          >
            Product Name
          </label>

          <input
            id="productName"
            type="text"
            name="productName"
            value={productData.productName}
            onChange={handleChange}
            placeholder="Ex - iPhone 15"
            required
            className="w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-2 text-xs text-white outline-none placeholder:text-gray-500 transition focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* PRICE + BRAND + CATEGORY */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {/* PRICE */}
          <div>
            <label
              htmlFor="productPrice"
              className="mb-1 block text-[11px] font-semibold text-gray-300 sm:text-xs"
            >
              Price (₹)
            </label>

            <input
              id="productPrice"
              type="number"
              name="productPrice"
              value={productData.productPrice}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
              required
              className="w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-2 text-xs text-white outline-none placeholder:text-gray-500 transition focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
            />
          </div>

          {/* BRAND */}
          <div>
            <label
              htmlFor="brand"
              className="mb-1 block text-[11px] font-semibold text-gray-300 sm:text-xs"
            >
              Brand
            </label>

            <input
              id="brand"
              type="text"
              name="brand"
              value={productData.brand}
              onChange={handleChange}
              placeholder="Ex - Apple"
              required
              className="w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-2 text-xs text-white outline-none placeholder:text-gray-500 transition focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label
              htmlFor="category"
              className="mb-1 block text-[11px] font-semibold text-gray-300 sm:text-xs"
            >
              Category
            </label>

            <input
              id="category"
              type="text"
              name="category"
              value={productData.category}
              onChange={handleChange}
              placeholder="Ex - Mobile"
              required
              className="w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-2 text-xs text-white outline-none placeholder:text-gray-500 transition focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <div>
          <label
            htmlFor="productDesc"
            className="mb-1 block text-[11px] font-semibold text-gray-300 sm:text-xs"
          >
            Description
          </label>

          <textarea
            id="productDesc"
            name="productDesc"
            value={productData.productDesc}
            onChange={handleChange}
            placeholder="Enter brief description..."
            rows={2}
            className="w-full resize-none rounded-md border border-gray-700 bg-gray-800 px-2.5 py-2 text-xs text-white outline-none placeholder:text-gray-500 transition focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
          />
        </div>

        {/* IMAGE UPLOAD */}
        <div className="border-t border-gray-800 pt-3">
          <label className="mb-2 block text-[11px] font-semibold text-gray-300 sm:text-xs">
            Product Images
          </label>

          <ImageUpload
            productData={productData}
            setProductData={setProductData}
          />
        </div>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end border-t border-gray-800 pt-3">
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-white px-5 py-2 text-xs font-bold text-black shadow-sm transition hover:bg-gray-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {loading ? "Adding Product..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
