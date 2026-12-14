import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import userLogo from "../assets/user.jpg";
import { toast } from "react-toastify";
import API from "../axios";
import { setUser } from "../redux/userSlice";
import MyOrder from "./MyOrder";

const Profile = () => {
  const { user } = useSelector((store) => store.user);
  const params = useParams();
  const navigate = useNavigate();
  const userId = params.userId;
  const [updateUser, setUpdateUser] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phoneNo: user?.phoneNo || "",
    address: user?.address || "",
    city: user?.city || "",
    zipCode: user?.zipCode || "",
    profilePic: user?.profilePic || "",
    role: user?.role || "",
  });

  const [file, setFile] = useState(null);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setUpdateUser({ ...updateUser, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setUpdateUser({
      ...updateUser,
      profilePic: URL.createObjectURL(selectedFile),
    }); // preview only
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const accessToken = localStorage.getItem("accessToken");
    try {
      // use formData for text + file
      const formData = new FormData();
      formData.append("firstName", updateUser.firstName);
      formData.append("lastName", updateUser.lastName);
      formData.append("email", updateUser.email);
      formData.append("phoneNo", updateUser.phoneNo);
      formData.append("address", updateUser.address);
      formData.append("city", updateUser.city);
      formData.append("zipCode", updateUser.zipCode);
      formData.append("role", updateUser.role);

      if (file) {
        formData.append("file", file); // image file for backend multer
      }
      const res = await API.put(
        `https://ekart-yt.onrender.com/api/v1/user/update/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );
      if (res.data.success) {
        toast.success(res.data.message);
        dispatch(setUser(res.data.user));
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update profile");
    }
  };

  return (
    <div className="relative mx-auto max-w-4xl my-9 rounded border bg-gray-900 p-8 rounded text-white shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* Left Side - Profile */}
        <div className="md:col-span-1 flex flex-col items-center border-b md:border-b-0 md:border-r border-gray-800 pb-4 md:pb-0">
          <h1 className="text-xl font-bold">Your Profile</h1>

          <p className="mt-1 text-center text-xs text-gray-400">
            Manage your profile details and settings
          </p>

          <img
            className="mt-5 h-20 w-20 rounded-full border-4 border-gray-700 bg-gray-800 object-cover shadow-lg"
            src={updateUser?.profilePic || userLogo}
            alt="Profile"
          />

          <label
            htmlFor="profile-picture"
            className="mt-2 cursor-pointer rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
          >
            Change Picture
            <input
              id="profile-picture"
              onChange={handleFileChange}
              type="file"
              accept="image/*"
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => navigate("/myorder")}
            className="mt-4 rounded-lg bg-white px-4 py-2 text-xs font-bold text-black hover:bg-gray-200"
          >
            View Orders
          </button>
        </div>

        {/* Right Side - Form */}
        <div className="md:col-span-3">
          <h2 className="mb-3 text-lg font-bold">Update Profile</h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3"
          >
            {[
              {
                id: "firstName",
                label: "First Name",
                placeholder: "John",
                type: "text",
              },
              {
                id: "lastName",
                label: "Last Name",
                placeholder: "Doe",
                type: "text",
              },
              { id: "email", label: "Email", type: "email", disabled: true },
              {
                id: "phoneNo",
                label: "Phone Number",
                placeholder: "Enter your contact number",
                type: "text",
              },
              {
                id: "address",
                label: "Address",
                placeholder: "Enter your address",
                type: "text",
              },
              {
                id: "city",
                label: "City",
                placeholder: "Enter your city",
                type: "text",
              },
              {
                id: "zipCode",
                label: "Zip Code",
                placeholder: "Enter your zip code",
                type: "text",
              },
            ].map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="mb-1 block text-xs font-medium text-gray-200"
                >
                  {field.label}
                </label>

                <input
                  id={field.id}
                  type={field.type}
                  name={field.id}
                  value={updateUser[field.id]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  disabled={field.disabled}
                  className={`w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-xs text-white outline-none placeholder:text-gray-500 transition focus:border-gray-500 focus:ring-1 focus:ring-gray-600 ${
                    field.disabled ? "cursor-not-allowed text-gray-500" : ""
                  }`}
                />
              </div>
            ))}

            <button
              type="submit"
              className="sm:col-span-2 w-full rounded-lg bg-white py-2.5 text-sm font-bold text-black shadow-sm transition hover:bg-gray-200 active:scale-[0.98]"
            >
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
