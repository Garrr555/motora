import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { CiStar } from "react-icons/ci";
import Link from "next/link";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image?: string;
  isNew?: boolean;
}

export default function UserCard({ user: user }: { user: User }) {
  return (
    <Link href={`/users/${user.id}`}>
      <div className="z-0 border border-blue-200 rounded-xl p-4 shadow hover:shadow-lg bg-white hover:bg-blue-50 duration-300 transition-all ease-in-out hover:scale-105 hover:-z-10">
        <Image
          src={user.image || "https://via.placeholder.com/150"}
          alt={user.firstName}
          className="w-20 h-20 rounded-full mx-auto mb-4"
          width={50}
          height={50}
        />
        <h2 className="text-lg font-bold text-center">
          {user.firstName} {user.lastName}
        </h2>
        <p className="text-center text-sm text-gray-500">{user.email}</p>
        <p className="text-center text-sm">{user.phone}</p>

        {user.isNew && (
          <span className="inline-flex items-center gap-1 mt-2 px-2 py-1 text-xs bg-green-200 text-green-800 rounded">
            <FaStar /> New
          </span>
        )}

        {!user.isNew && (
          <span className="inline-flex items-center gap-1 mt-2 px-2 py-1 text-xs bg-blue-200 text-green-800 rounded">
            <CiStar /> Old
          </span>
        )}
      </div>
    </Link>
  );
}
