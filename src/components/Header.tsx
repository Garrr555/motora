/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    window.location.href = "/login";
  };
  return (
    <header className="bg-blue-400 text-white py-5 shadow-md fixed top-0 left-0 right-0 w-full z-10">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href={"/"}>
          <h1 className="text-3xl font-bold">User Manager</h1>
        </Link>

        {user ? (
          <div className="flex items-center justify-end gap-3">
            <span>
              Hello, {user.firstName} {user.lastName}
            </span>
            <Image
              src={user.image || "https://via.placeholder.com/40"}
              alt="Profile"
              width={40}
              height={40}
              className="rounded-full"
            />
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex justify-center items-center gap-5">
            <Link href={"/login"}>
              <h1 className="text-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-xl duration-300 transition-all ease-in-out hover:scale-105">
                Login
              </h1>
            </Link>
            <Link href={"/register"}>
              <h1 className="text-xl text-blue-500 bg-gray-50 hover:bg-gray-200 px-4 py-2 rounded-xl duration-300 transition-all ease-in-out hover:scale-105">
                Register
              </h1>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
