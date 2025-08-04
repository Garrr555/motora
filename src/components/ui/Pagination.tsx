"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setPage } from "@/features/users/usersSlice";

export default function Pagination() {
  const dispatch = useAppDispatch();
  const { page, total } = useAppSelector((state) => state.users);

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="flex items-center justify-end gap-2 mt-4">
      <button
        className="btn-secondary"
        disabled={page === 1}
        onClick={() => dispatch(setPage(page - 1))}
      >
        Prev
      </button>
      <span>
        {page} / {totalPages}
      </span>
      <button
        className="btn-secondary"
        disabled={page === totalPages}
        onClick={() => dispatch(setPage(page + 1))}
      >
        Next
      </button>
    </div>
  );
}
