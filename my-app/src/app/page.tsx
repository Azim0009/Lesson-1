"use client";

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "./store";
import { useEffect, useState } from "react";
import { AddUser, DeleteUser, EditUser, GetTodo, User } from "../api/api";
import {
  Modal,
  Box,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

const emptyUser = {
  name: "",
  image: "",
  email: "",
  status: false,
};

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
  display: "flex",
  flexDirection: "column",
  gap: 2,
};

const Page = () => {
  const { data } = useSelector((state: RootState) => state.counter);
  const dispatch = useDispatch<AppDispatch>();

  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [form, setForm] = useState(emptyUser);

  useEffect(() => {
    dispatch(GetTodo());
  }, [dispatch]);

  const handleSubmit = () => {
    if (editUser) {
      dispatch(EditUser({ ...editUser, ...form }));
    } else {
      dispatch(AddUser(form));
    }
    setOpen(false);
    setEditUser(null);
    setForm(emptyUser);
  };

  const openEdit = (user: User) => {
    setEditUser(user);
    setForm({
      name: user.name,
      image: user.image,
      email: user.email,
      status: user.status,
    });
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto mb-8 flex justify-end">
        <button
          onClick={() => setOpen(true)}
          className="px-5 py-2 rounded-xl bg-black text-white"
        >
          + Add
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((e) => (
          <div
            key={e.id}
            className="bg-white rounded-2xl shadow hover:shadow-xl transition"
          >
            <img src={e.image} className="h-48 w-full object-cover" />

            <div className="p-6">
              <h2 className="font-semibold">{e.name}</h2>
              <p className="text-sm text-gray-500">{e.email}</p>

              <p
                className={`text-sm font-medium mb-4 ${
                  e.status ? "text-green-600" : "text-red-600"
                }`}
              >
                {e.status ? "ACTIVE" : "INACTIVE"}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => openEdit(e)}
                  className="flex-1 bg-gray-100 py-2 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => dispatch(DeleteUser(e.id))}
                  className="flex-1 bg-red-500 text-white py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={style}>
          <h2 className="text-lg font-semibold">
            {editUser ? "Edit User" : "Add User"}
          </h2>

          <TextField
            label="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <TextField
            label="Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />

          <TextField
            label="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.checked })
                }
              />
            }
            label="Active"
          />

          <Button variant="contained" onClick={handleSubmit}>
            Save
          </Button>
        </Box>
      </Modal>
    </div>
  );
};

export default Page;
