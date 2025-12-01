import { api } from "./api";

export async function createUser(firstName, lastName) {
  const newUser = {
    first_name: firstName,
    last_name: lastName,
  };
  const res = await api.post("/users", newUser);
  return res.data;
}

export async function getUserDataById(userId) {
  const res = await api.get(`/users/${userId}`);
  return res.data;
}
