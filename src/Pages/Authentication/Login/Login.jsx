import React from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import GoogleButton from "../../../Shared/GoogleLoginButton/GoogleButton";
import useAuth from "../../../hooks/useAuth";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { loginUserWithEmail } = useAuth();
  const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';

  const onSubmit = async (data) => {
    console.log(data);
    // TODO: Call backend or Firebase login here

    loginUserWithEmail(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        // Example success alert
        Swal.fire({
          title: "Success!",
          text: "Logged in successfully!",
          icon: "success",
          confirmButtonText: "OK",
        });
        navigate(from)
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          title: "Error!",
          text: error.message,
          icon: "error",
          confirmButtonText: "OK",
        });
      });
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white rounded-xl shadow p-8">
      <h2 className="text-2xl font-bold text-center mb-6">
        Login to EduBridge
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
            {...register("password", { required: "Password is required" })}
            className="w-full px-3 py-2 border rounded"
            placeholder="Password"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-linear-to-bl from-violet-500 to-fuchsia-500 text-white hover:bg-violet-700 transition"
        >
          Login
        </button>
        <p className="text-sm text-gray-500 text-center">
          Don't have an Account?{" "}
          <Link to="/register" className="text-violet-500">
            Register Here
          </Link>
        </p>
      </form>

      {/* Social login buttons placeholder */}
      <GoogleButton></GoogleButton>
    </div>
  );
};

export default Login;
