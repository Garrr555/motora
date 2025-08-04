import { api } from "./api";

export async function getUsersApi(page: number) {
  const limit = 10;
  const skip = (page - 1) * limit;
  const res = await api.get(`/users?limit=${limit}&skip=${skip}`);
  return res.data;
}
