"use client";
import { FaSearch } from "react-icons/fa";

interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchBar({ search, setSearch }: SearchBarProps) {
  return (
    <div className="flex items-center gap-2 border rounded-full p-2 w-full md:w-1/2">
      <FaSearch className="text-gray-500" />
      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 outline-none"
      />
    </div>
  );
}
