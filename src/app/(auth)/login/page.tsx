/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { validateLogin } from "@/utils/validation";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const route = useRouter()
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<any>({});
  const [isValid, setIsValid] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newForm = { ...form, [e.target.name]: e.target.value };
    setForm(newForm);
    const { errors, isValid } = validateLogin(newForm);
    setErrors(errors);
    setIsValid(isValid);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();

    const savedUsers = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]"
    );

    const foundUser = savedUsers.find(
      (u: any) => u.email === form.email && u.password === form.password
    );

    if (!foundUser) {
      toast.error("Invalid email or password");
      return;
    }

    // Simpan user yang sedang login
    localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

    toast.success("Login successful!");

    // Redirect ke home
    window.location.href = "/";
    route.push("/")
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[56px] text-[#44444F]">
            Login
          </h1>
          <p className="text-gray-500 text-[16px] mt-5">
            Just sign in if you have an account in here. Enjoy our Website
          </p>
        </div>

        <form
          onSubmit={(e) => handleSubmit(e)}
          className="bg-white shadow-md rounded-xl p-8 space-y-4"
        >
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
                errors.email ? "focus:border-red-500" : "focus:border-[#50B5FF]"
              }`}
            />
            <label
              htmlFor="email"
              className={`${
                errors.email
                  ? "peer-focus:text-red-500"
                  : "peer-focus:text-[#50B5FF]"
              } absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xl peer-focus:top-1 peer-focus:text-xs  bg-white px-1`}
            >
              Your Email / Username
            </label>
          </div>
          {errors.email && <p className="text-red-500 px-2">{errors.email}</p>}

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
                errors.password
                  ? "focus:border-red-500"
                  : "focus:border-[#50B5FF]"
              }`}
            />
            <label
              htmlFor="password"
              className={`${
                errors.password
                  ? "peer-focus:text-red-500"
                  : "peer-focus:text-[#50B5FF]"
              } absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xl peer-focus:top-1 peer-focus:text-xs  bg-white px-1`}
            >
              Enter Password
            </label>
          </div>
          {errors.password && (
            <p className="text-red-500 px-2">{errors.password}</p>
          )}

          {/* Confirm Password */}
          <div className="relative mt-6">
            <input
              name="confirmPassword"
              id="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder=" "
              className={`peer w-full rounded-xl border border-gray-400 px-3 py-3.5 text-sm placeholder-transparent  outline-none ${
                errors.confirmPassword
                  ? "focus:border-red-500"
                  : "focus:border-[#50B5FF]"
              }`}
            />
            <label
              htmlFor="confirmPassword"
              className={`${
                errors.confirmPassword
                  ? "peer-focus:text-red-500"
                  : "peer-focus:text-[#50B5FF]"
              } absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xl peer-focus:top-1 peer-focus:text-xs  bg-white px-1`}
            >
              Confirm Password
            </label>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 px-2">{errors.confirmPassword}</p>
          )}

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={!isValid}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
