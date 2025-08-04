import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk untuk ambil data user dari DummyJSON API
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async ({ limit, skip }: { limit: number; skip: number }) => {
    const res = await axios.get(
      `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
    );
    return {
      users: res.data.users,
      total: res.data.total,
    };
  }
);

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  image?: string;
  isNew?: boolean;
}

interface UsersState {
  users: User[];
  loading: boolean;
  page: number;
  total: number; // tambahkan total
}

const initialState: UsersState = {
  users: [],
  loading: false,
  page: 1,
  total: 0,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    addUser: (state, action: PayloadAction<User>) => {
      state.users.unshift(action.payload);
    },
    editUser: (
      state,
      action: PayloadAction<{
        id: number;
        email: string;
        phone?: string;
        firstName?: string;
        lastName?: string;
      }>
    ) => {
      const userIndex = state.users.findIndex(
        (u) => u.id === action.payload.id
      );
      if (userIndex !== -1) {
        state.users[userIndex].email = action.payload.email;
      }
    },
    deleteUser: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload.users;
        state.total = action.payload.total; // simpan total di state
        state.loading = false;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setPage, addUser, editUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
