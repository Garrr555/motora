"use client";

import { useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { addUser } from "@/features/users/usersSlice";
import { validateEmail, validatePhone } from "@/lib/abstractApi";
import { toast } from "sonner";

export default function AddUserPage() {
  const dispatch = useAppDispatch();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getRandomAvatar = () => {
    return `https://randomuser.me/api/portraits/${
      Math.random() > 0.5 ? "men" : "women"
    }/${Math.floor(Math.random() * 99)}.jpg`;
  };

  const handleValidateAndAdd = async () => {
    setStatus("Validating...");

    // Cek email & phone
    const isEmailValid = form.email ? await validateEmail(form.email) : false;
    const isPhoneValid = form.phone ? await validatePhone(form.phone) : false;

    if (isEmailValid || isPhoneValid) {
      const newUser = {
        ...form,
        id: Date.now(),
        image: getRandomAvatar(),
        isNew: true,
      };

      // Simpan ke Redux
      dispatch(addUser(newUser));

      // Simpan ke localStorage supaya tetap ada setelah refresh
      const savedUsers = JSON.parse(
        localStorage.getItem("registeredUsers") || "[]"
      );
      savedUsers.push(newUser);
      localStorage.setItem("registeredUsers", JSON.stringify(savedUsers));

      setStatus("✅ Valid & Saved");
      toast.success("✅ Valid & Saved");
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
      });
    } else {
      setStatus("❌ Invalid email or phone");
      toast.error("❌ Invalid email or phone");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[56px] text-[#44444F]">
            Register
          </h1>
          <p className="text-gray-500 text-[16px] mt-5">
            Create an account to get started
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-8 space-y-4 w-[450px]">
          {/* First Name */}
          <div className="relative">
            <input
              name="firstName"
              id="firstName"
              type="text"
              value={form.firstName}
              onChange={handleChange}
              placeholder=" "
              className={`peer w-full rounded-xl border border-gray-400 px-3 py-3.5 text-sm placeholder-transparent  outline-none ${
                false ? "focus:border-red-500" : "focus:border-[#50B5FF]"
              }`}
            />
            <label
              htmlFor="firstName"
              className={`${
                false ? "peer-focus:text-red-500" : "peer-focus:text-[#50B5FF]"
              } absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xl peer-focus:top-1 peer-focus:text-xs  bg-white px-1`}
            >
              First Name
            </label>
          </div>
          {/* Last Name */}
          <div className="relative">
            <input
              name="lastName"
              id="lastName"
              type="text"
              value={form.lastName}
              onChange={handleChange}
              placeholder=" "
              className={`peer w-full rounded-xl border border-gray-400 px-3 py-3.5 text-sm placeholder-transparent  outline-none ${
                false ? "focus:border-red-500" : "focus:border-[#50B5FF]"
              }`}
            />
            <label
              htmlFor="lastname"
              className={`${
                false ? "peer-focus:text-red-500" : "peer-focus:text-[#50B5FF]"
              } absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xl peer-focus:top-1 peer-focus:text-xs  bg-white px-1`}
            >
              Last Name
            </label>
          </div>

          {/* Email */}
          <div className="relative">
            <input
              name="email"
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder=" "
              className={`peer w-full rounded-xl border border-gray-400 px-3 py-3.5 text-sm placeholder-transparent  outline-none ${
                false ? "focus:border-red-500" : "focus:border-[#50B5FF]"
              }`}
            />
            <label
              htmlFor="email"
              className={`${
                false ? "peer-focus:text-red-500" : "peer-focus:text-[#50B5FF]"
              } absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xl peer-focus:top-1 peer-focus:text-xs  bg-white px-1`}
            >
              Your Email / Username
            </label>
          </div>

          {/* Phone */}
          <div className="relative">
            <input
              name="phone"
              id="phone"
              type="text"
              value={form.phone}
              onChange={handleChange}
              placeholder=" "
              className={`peer w-full rounded-xl border border-gray-400 px-3 py-3.5 text-sm placeholder-transparent  outline-none ${
                false ? "focus:border-red-500" : "focus:border-[#50B5FF]"
              }`}
            />
            <label
              htmlFor="phone"
              className={`${
                false ? "peer-focus:text-red-500" : "peer-focus:text-[#50B5FF]"
              } absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xl peer-focus:top-1 peer-focus:text-xs  bg-white px-1`}
            >
              Phone Number
            </label>
          </div>

          {/* Password */}
          <div className="relative mt-6">
            <input
              name="password"
              id="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder=" "
              className={`peer w-full rounded-xl border border-gray-400 px-3 py-3.5 text-sm placeholder-transparent  outline-none ${
                false ? "focus:border-red-500" : "focus:border-[#50B5FF]"
              }`}
            />
            <label
              htmlFor="password"
              className={`${
                false ? "peer-focus:text-red-500" : "peer-focus:text-[#50B5FF]"
              } absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xl peer-focus:top-1 peer-focus:text-xs  bg-white px-1`}
            >
              Password
            </label>
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            onClick={handleValidateAndAdd}
          >
            {status ? status : "Validate & Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
