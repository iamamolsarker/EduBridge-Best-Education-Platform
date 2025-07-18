import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router";
import Swal from "sweetalert2";
import GoogleButton from "../../../Shared/GoogleLoginButton/GoogleButton";
import useAuth from "../../../hooks/useAuth";
import axios from "axios";
import useAxios from "../../../hooks/useAxios";

const Register = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const { createUserWithEmail, updateUser } = useAuth();
  const [profilePic, setProfilePic] = useState("");
  const axiosInstance = useAxios();

  const navigate = useNavigate()

  const onSubmit = async (data) => {
    console.log(data);
    // TODO: Send data to backend & create user
    createUserWithEmail(data.email, data.password)
      .then(async (result) => {
        console.log(result.user);

        //save user in DB
        const userInfo = {
          name: data.name,
          email: data.email,
          role: "student",
          created_at: new Date().toISOString(),
        };

        const userRes = await axiosInstance.post("/users", userInfo);
        if (userRes.data.insertedId) {
          Swal.fire({
            title: "Success!",
            text: "Registration successful!",
            icon: "success",
            confirmButtonText: "OK",
          });
          navigate('/login')
        }

        //update profile in firebase
        const updatedProfile = {
          displayName: data.name,
          photoURL: profilePic,
        };

        updateUser(updatedProfile)
          .then(() => {
            console.log("profile name and photo updated");
          })
          .catch((error) => {
            console.log(error);
          });
      })
      .catch((error) => {
        console.log(error);
      });

    reset();
  };

  const handleImageUpload = async (e) => {
    const image = e.target.files[0];
    // console.log(image);

    const formData = new FormData();
    formData.append("image", image);

    const imagUploadUrl = `https://api.imgbb.com/1/upload?key=${
      import.meta.env.VITE_image_upload_key
    }`;
    const res = await axios.post(imagUploadUrl, formData);

    setProfilePic(res.data.data.url);
  };
  return (
    <div className="max-w-md mx-auto mt-10 bg-white rounded-xl shadow p-8">
      <h2 className="text-2xl font-bold text-center mb-6">
        Sign Up to EduBridge
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            {...register("name", { required: "Name is required" })}
            className="w-full px-3 py-2 border rounded"
            placeholder="Your Name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            {...register("email", { required: "Email is required" })}
            className="w-full px-3 py-2 border rounded"
            placeholder="Your email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block mb-1 font-medium">Password</label>
          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: 6,
            })}
            className="w-full px-3 py-2 border rounded"
            placeholder="Password"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        {/* Photo URL */}
        <div>
          <label className="block mb-1 font-medium">Upload Photo</label>
          <input
            type="file"
            onChange={handleImageUpload}
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-linear-to-bl from-violet-500 to-fuchsia-500 text-white hover:bg-violet-700 transition"
        >
          Register
        </button>
        <p className="text-sm text-gray-500 text-center">
          Already have an Account?{" "}
          <Link to="/login" className="text-violet-500">
            Login Here
          </Link>
        </p>
      </form>
      <GoogleButton></GoogleButton>
    </div>
  );
};

export default Register;
