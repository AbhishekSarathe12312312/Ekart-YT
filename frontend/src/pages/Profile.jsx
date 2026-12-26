
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import userLogo from "../assets/user.jpg";
import { toast } from "react-toastify";
import API from "../axios";
import { setUser } from "../redux/userSlice";

const Profile = () => {
  const { user } = useSelector((store) => store.user);
  const params = useParams();
  const navigate = useNavigate();
  const userId = params.userId;
  const dispatch = useDispatch();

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
  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleChange = (e) => {
    setUpdateUser({
      ...updateUser,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    setFile(selectedFile);

    setUpdateUser({
      ...updateUser,
      profilePic: URL.createObjectURL(selectedFile),
    });
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setUpdateUser({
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

    setFile(null);
    setIsEditing(false);
  };

  // UPDATE PROFILE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isUpdating) return;

    const accessToken = localStorage.getItem("accessToken");

    try {
      setIsUpdating(true);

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
        formData.append("file", file);
      }

      const res = await API.put(
        `https://ekart-yt.onrender.com/api/v1/user/update/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);

        dispatch(setUser(res.data.user));

        setUpdateUser({
          firstName: res.data.user?.firstName || "",
          lastName: res.data.user?.lastName || "",
          email: res.data.user?.email || "",
          phoneNo: res.data.user?.phoneNo || "",
          address: res.data.user?.address || "",
          city: res.data.user?.city || "",
          zipCode: res.data.user?.zipCode || "",
          profilePic: res.data.user?.profilePic || "",
          role: res.data.user?.role || "",
        });

        setFile(null);
        setIsEditing(false);
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Failed to update profile"
      );
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="relative mx-auto my-9 max-w-4xl rounded border bg-gray-900 p-8 text-white shadow-xl">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">

        {/* LEFT SIDE - PROFILE */}
        <div className="flex flex-col items-center border-b border-gray-800 pb-4 md:col-span-1 md:border-b-0 md:border-r md:pb-0">

          <h1 className="text-xl font-bold">Your Profile</h1>

          <p className="mt-1 text-center text-xs text-gray-400">
            Manage your profile details and settings
          </p>

          <img
            className="mt-5 h-20 w-20 rounded-full border-4 border-gray-700 bg-gray-800 object-cover shadow-lg"
            src={updateUser.profilePic || userLogo}
            alt="Profile"
          />

          {/* CHANGE PROFILE PICTURE */}
          {isEditing && (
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
          )}

          <button
            type="button"
            onClick={() => navigate("/myorder")}
            className="mt-4 rounded-lg bg-white px-4 py-2 text-xs font-bold text-black hover:bg-gray-200"
          >
            View Orders
          </button>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="md:col-span-3">

          {/* HEADING + EDIT BUTTON */}
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">
              Profile Details
            </h2>

            {!isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 active:scale-95"
              >
                Edit Profile
              </button>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2"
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
              {
                id: "email",
                label: "Email",
                type: "email",
                disabled: true,
              },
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
                  disabled={field.disabled || !isEditing}
                  className={`w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-xs text-white outline-none placeholder:text-gray-500 transition focus:border-gray-500 focus:ring-1 focus:ring-gray-600 disabled:cursor-not-allowed disabled:opacity-70 ${
                    field.disabled ? "text-gray-500" : ""
                  }`}
                />
              </div>
            ))}

            {/* UPDATE + CANCEL BUTTONS */}
            {isEditing && (
              <div className="flex gap-3 sm:col-span-2">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isUpdating ? "Updating..." : "Update Profile"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={isUpdating}
                  className="flex-1 rounded-lg border border-gray-700 bg-gray-800 py-2.5 text-sm font-bold text-gray-300 transition hover:bg-gray-700 active:scale-[0.98] disabled:opacity-60"
                >
                  Cancel
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
