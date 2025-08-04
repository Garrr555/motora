/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useParams, useRouter } from "next/navigation";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { editUser, deleteUser } from "@/features/users/usersSlice";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { FaEdit, FaTrash, FaTimes } from "react-icons/fa";
import Image from "next/image";

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { users } = useAppSelector((state) => state.users);

  const [user, setUser] = useState<any>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // State form edit
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    let foundUser = users.find((u) => u.id === Number(id));

    if (!foundUser) {
      const savedUsers = JSON.parse(
        localStorage.getItem("registeredUsers") || "[]"
      );
      foundUser = savedUsers.find((u: any) => u.id === Number(id));
    }

    const fetchFromApi = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/users/${id}`);
        if (res.ok) {
          const data = await res.json();
          setUser(data);
          setFirstName(data.firstName || "");
          setLastName(data.lastName || "");
          setEmail(data.email || "");
          setPhone(data.phone || "");
        }
      } catch (err) {
        console.error("Failed to fetch user:", err);
      }
    };

    if (foundUser) {
      setUser(foundUser);
      setFirstName(foundUser.firstName || "");
      setLastName(foundUser.lastName || "");
      setEmail(foundUser.email || "");
      setPhone(foundUser.phone || "");
    } else {
      fetchFromApi();
    }
  }, [id, users]);

  if (!user) {
    return <p className="p-4 text-center">User not found</p>;
  }

  const handleSave = () => {
    dispatch(editUser({ id: user.id, firstName, lastName, email, phone }));

    const savedUsers = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]"
    );
    const index = savedUsers.findIndex((u: any) => u.id === user.id);
    if (index !== -1) {
      savedUsers[index] = {
        ...savedUsers[index],
        firstName,
        lastName,
        email,
        phone,
      };
      localStorage.setItem("registeredUsers", JSON.stringify(savedUsers));
    }

    toast.success("User updated successfully");
    setIsEditModalOpen(false);
  };

  const handleDelete = () => {
    dispatch(deleteUser(user.id));
    const savedUsers = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]"
    );
    localStorage.setItem(
      "registeredUsers",
      JSON.stringify(savedUsers.filter((u: any) => u.id !== user.id))
    );

    toast.success("User deleted successfully");
    setIsDeleteModalOpen(false);
    router.push("/");
  };

  return (
    <div className="w-xl h-full mx-auto">
      <div className=" bg-white shadow rounded-lg border border-blue-200 p-6 my-20">
        <Image
          width={200}
          height={200}
          src={user.image || "https://via.placeholder.com/150"}
          alt={`${user.firstName} ${user.lastName}`}
          className=" rounded-full mx-auto mb-4 border-2 border-green-200 object-cover"
        />

        <div className="grid grid-cols-[120px_1fr] gap-y-2 text-lg font-semibold mt-10">
          <div>ID</div>
          <div>: {user.id}</div>

          <div>First Name</div>
          <div>: {user.firstName}</div>

          <div>Last Name</div>
          <div> : {user.lastName}</div>

          <div>Email</div>
          <div> : {user.email}</div>

          <div>Phone</div>
          <div>: {user.phone}</div>
        </div>

        <br />
        <hr className="text-blue-500" />

        <div className="flex gap-4 mt-4">
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="duration-300 transition-all ease-in-out hover:scale-105 flex-1 bg-blue-500 text-white font-semibold p-2 rounded flex items-center justify-center gap-2 hover:bg-blue-600"
          >
            <FaEdit /> Edit
          </button>
          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="duration-300 transition-all ease-in-out hover:scale-105 flex-1 border border-red-500 text-red-500 font-semibold p-2 rounded flex items-center justify-center gap-2 hover:bg-red-600"
          >
            <FaTrash /> Delete
          </button>
        </div>
      </div>

      {/* Modal Edit */}
      {isEditModalOpen && (
        <div>
          <div className="fixed inset-0 flex items-center justify-center bg-black opacity-60 p-4"></div>
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-xl shadow-lg w-full max-w-xl">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <FaTimes />
            </button>
            <h3 className="text-xl font-bold mb-4">Edit User</h3>

            <div className="flex flex-col gap-4 justify-center items-center">
              <div className="relative w-full">
                <input
                  name="firstName"
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="peer text-md w-full rounded-xl border border-gray-400 px-3 pt-5 pb-2 placeholder-transparent focus:border-[#50B5FF] outline-none"
                />
                <label
                  htmlFor="firstName"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#50B5FF] bg-white px-1"
                >
                  First Name
                </label>
              </div>

              <div className="relative w-full">
                <input
                  name="lastName"
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="peer text-md w-full rounded-xl border border-gray-400 px-3 pt-5 pb-2 placeholder-transparent focus:border-[#50B5FF] outline-none"
                />
                <label
                  htmlFor="lastName"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#50B5FF] bg-white px-1"
                >
                  Last Name
                </label>
              </div>

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="outline-none focus:border-[#50B5FF] border border-gray-400 px-3 py-3.5 w-full rounded-xl text-gray-500"
              />

              <div className="relative w-full">
                <input
                  name="phone"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="peer text-md w-full rounded-xl border border-gray-400 px-3 pt-5 pb-2 placeholder-transparent focus:border-[#50B5FF] outline-none"
                />
                <label
                  htmlFor="phone"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#50B5FF] bg-white px-1"
                >
                  Phone Number
                </label>
              </div>
              <br />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="duration-300 transition-all ease-in-out hover:scale-105 flex-1 bg-green-500 text-white p-2 rounded hover:bg-green-600"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="duration-300 transition-all ease-in-out hover:scale-105 flex-1 bg-gray-400 text-white p-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Delete */}
      {isDeleteModalOpen && (
        <div>
          <div className="fixed inset-0 flex items-center justify-center bg-black opacity-60 p-4 z-5"></div>
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded shadow-lg w-full max-w-md z-6">
            <h3 className="text-xl font-bold mb-4">Confirm Delete</h3>
            <p className="mb-4">Are you sure you want to delete this user?</p>
            <div className="flex gap-3">
              <button
                onClick={handleDelete}
                className="duration-300 transition-all ease-in-out hover:scale-105 flex-1 bg-red-500 text-white p-2 rounded hover:bg-red-600"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="duration-300 transition-all ease-in-out hover:scale-105 flex-1 bg-gray-400 text-white p-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
