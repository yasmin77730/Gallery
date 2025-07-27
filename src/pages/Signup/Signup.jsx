import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";

export default function Signup() {
  const navigate = useNavigate();
  const [accountError, setAccountError] = useState(null);

  async function sendDataToApi(values) {
    const loadingToastId = toast.loading("Registering...");

    const payload = {
      email: values.email,
      username: values.username,
      password: values.password,
      name: {
        firstname: values.firstname,
        lastname: values.lastname
      },
      address: {
        city: values.city,
        street: values.street,
        number: +values.number,
        zipcode: values.zipcode,
        geolocation: {
          lat: "0",
          long: "0"
        }
      },
      phone: values.phone
    };

    try {
      const { data } = await axios.post(
        "https://fakestoreapi.com/users",
        payload
      );

      toast.success("Account created successfully!");
      toast.dismiss(loadingToastId);
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      toast.dismiss(loadingToastId);
      toast.error("Something went wrong");
      setAccountError("Registration failed. Try again.");
      console.log(error);
    }
  }

  const validation = Yup.object({
    username: Yup.string().required("Username is required"),
    firstname: Yup.string().required("First name is required"),
    lastname: Yup.string().required("Last name is required"),
    email: Yup.string().email().required("Email is required"),
    password: Yup.string()
      .required("Password is required")
      .min(6, "Minimum 6 characters"),
    phone: Yup.string().required("Phone is required"),
    city: Yup.string().required("City is required"),
    street: Yup.string().required("Street is required"),
    number: Yup.number().required("Address number is required"),
    zipcode: Yup.string().required("Zipcode is required")
  });

  const formik = useFormik({
    initialValues: {
      username: "",
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      phone: "",
      city: "",
      street: "",
      number: "",
      zipcode: ""
    },
    validationSchema: validation,
    onSubmit: sendDataToApi
  });

  return (
    <div className="max-w-lg mx-auto my-10 p-6 border rounded-lg shadow space-y-4">
      <h1 className="text-2xl font-bold text-center">Create Account</h1>
      <form onSubmit={formik.handleSubmit} className="space-y-4">

        {/* Username */}
        <input
          name="username"
          placeholder="Username"
          onChange={formik.handleChange}
          value={formik.values.username}
          className="w-full border p-2 rounded"
        />
        {formik.touched.username && formik.errors.username && (
          <p className="text-red-500 text-sm">{formik.errors.username}</p>
        )}

        {/* Name */}
        <div className="flex gap-2">
          <input
            name="firstname"
            placeholder="First name"
            onChange={formik.handleChange}
            value={formik.values.firstname}
            className="w-1/2 border p-2 rounded"
          />
          <input
            name="lastname"
            placeholder="Last name"
            onChange={formik.handleChange}
            value={formik.values.lastname}
            className="w-1/2 border p-2 rounded"
          />
        </div>
        {(formik.touched.firstname && formik.errors.firstname) && <p className="text-red-500 text-sm">{formik.errors.firstname}</p>}
        {(formik.touched.lastname && formik.errors.lastname) && <p className="text-red-500 text-sm">{formik.errors.lastname}</p>}

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={formik.handleChange}
          value={formik.values.email}
          className="w-full border p-2 rounded"
        />
        {formik.touched.email && formik.errors.email && (
          <p className="text-red-500 text-sm">{formik.errors.email}</p>
        )}

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={formik.handleChange}
          value={formik.values.password}
          className="w-full border p-2 rounded"
        />
        {formik.touched.password && formik.errors.password && (
          <p className="text-red-500 text-sm">{formik.errors.password}</p>
        )}

        {/* Phone */}
        <input
          name="phone"
          placeholder="Phone"
          onChange={formik.handleChange}
          value={formik.values.phone}
          className="w-full border p-2 rounded"
        />
        {formik.touched.phone && formik.errors.phone && (
          <p className="text-red-500 text-sm">{formik.errors.phone}</p>
        )}

        {/* Address */}
        <div className="flex gap-2">
          <input
            name="city"
            placeholder="City"
            onChange={formik.handleChange}
            value={formik.values.city}
            className="w-1/3 border p-2 rounded"
          />
          <input
            name="street"
            placeholder="Street"
            onChange={formik.handleChange}
            value={formik.values.street}
            className="w-1/3 border p-2 rounded"
          />
          <input
            name="number"
            placeholder="Number"
            onChange={formik.handleChange}
            value={formik.values.number}
            className="w-1/3 border p-2 rounded"
          />
        </div>

        <input
          name="zipcode"
          placeholder="Zipcode"
          onChange={formik.handleChange}
          value={formik.values.zipcode}
          className="w-full border p-2 rounded"
        />
        {formik.touched.zipcode && formik.errors.zipcode && (
          <p className="text-red-500 text-sm">{formik.errors.zipcode}</p>
        )}

        {/* Error */}
        {accountError && (
          <p className="text-red-600 text-sm mt-2">{accountError}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-amber-500 hover:bg-amber-600 text-white p-2 rounded"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
