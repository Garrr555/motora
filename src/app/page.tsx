"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchUsers } from "@/features/users/usersSlice";
import SearchBar from "@/components/SearchBar";
import UserCard from "@/components/UserCard";
import Pagination from "@/components/ui/Pagination";
import { FaTimes, FaUserPlus } from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import Link from "next/link";
import AddUserPage from "./add/page";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image?: string;
  isNew?: boolean;
}

export default function Home() {
  const dispatch = useAppDispatch();
  const { users, loading, page } = useAppSelector((state) => state.users);
  const [localUsers, setLocalUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers({ limit: 10, skip: (page - 1) * 10 }));
  }, [dispatch, page]);

  useEffect(() => {
    const savedUsers = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]"
    );
    setLocalUsers(savedUsers);
  }, []);

  const allUsers = [...localUsers, ...users];

  const filteredUsers = allUsers.filter((u) => {
    const query = search.toLowerCase();
    return (
      u.firstName?.toLowerCase().includes(query) ||
      u.lastName?.toLowerCase().includes(query) ||
      u.email?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="p-6 bg-[#ededed]">
      <div className="flex justify-between items-center mb-4">
        <SearchBar search={search} setSearch={setSearch} />
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-green-200 hover:bg-green-300 px-4 py-3 rounded-full cursor-pointer text-2xl font-bold flex items-center gap-2 text-green-600"
        >
          <FaUserPlus className="" /> Add User
        </button>
      </div>
      <hr />

      {loading ? (
        <div className="w-full h-full flex flex-col justify-center items-center text-gray-500">
          <div className="mt-56"></div>
          <AiOutlineLoading3Quarters />
          <p className="text-center">Loading...</p>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 hover:gap-5 transition-all ease-in-out duration-300">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user as User} />
            ))}
          </div>
          <br />
          <hr />
          <Pagination />
        </div>
      )}

      {isAddModalOpen && (
        <div>
          <div className="fixed inset-0 flex items-center justify-center bg-black opacity-60 p-4"></div>
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-2 rounded-xl shadow-lg w-full max-w-lg">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <FaTimes />
            </button>
            <AddUserPage />
          </div>
        </div>
      )}
    </div>
  );
}
