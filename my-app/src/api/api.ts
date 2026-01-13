import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export interface User {
  id: string;
  name: string;
  image: string;
  email: string;
  status: boolean;
}

const api = "https://68c95870ceef5a150f647524.mockapi.io/USERS";

export const GetTodo = createAsyncThunk("counter/GetTodo", async () => {
  const { data } = await axios.get<User[]>(api);
  return data;
});

export const DeleteUser = createAsyncThunk(
  "counter/DeleteUser",
  async (id: string, { dispatch }) => {
    await axios.delete(`${api}/${id}`);
    dispatch(GetTodo());
  }
);

export const AddUser = createAsyncThunk(
  "counter/AddUser",
  async (user: Omit<User, "id">, { dispatch }) => {
    await axios.post(api, user);
    dispatch(GetTodo());
  }
);

export const EditUser = createAsyncThunk(
  "counter/EditUser",
  async (user: User, { dispatch }) => {
    await axios.put(`${api}/${user.id}`, user);
    dispatch(GetTodo());
  }
);
