import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";

export default function Login() {
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState(null);

  async function sendDataToLogin(values) {
    const loadingToastId = toast.loading("Logging in...");

    try {
      const { data } = await axios.post(
        "https://fakestoreapi.com/auth/login",
        {
          username: values.username,
          password: values.password,
        }
      );

      toast.success("Login successful!");
      toast.dismiss(loadingToastId);

      console.log(data); 

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      toast.error("Login failed");
      toast.dismiss(loadingToastId);

      if (error.response?.data) {
       setLoginError(error.response?.data || "Invalid credentials");
      } else {
        setLoginError("Something went wrong. Try again.");
      }
    }
  }

  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
  });

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema,
    onSubmit: sendDataToLogin,
  });

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl mb-4 font-bold text-center">Login</h1>

      <form onSubmit={formik.handleSubmit} className="space-y-4">
        {/* Username */}
        <div>
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full p-2 border rounded"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.username}
          />
          {formik.touched.username && formik.errors.username && (
            <p className="text-red-500 text-sm">{formik.errors.username}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-500 text-sm">{formik.errors.password}</p>
          )}
        </div>

        {/* API Error */}
        {loginError && <p className="text-red-600 text-sm">{loginError}</p>}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-amber-500 hover:bg-amber-600 text-white p-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}
