import React, { useState } from "react";
import API from "../api/api";
import toast from "react-hot-toast";
import "../styles/form.css";

const AdminSettings = () => {
  const [form, setForm] = useState({
    currentPassword: "",
    newEmail: "",
    newPassword: ""
  });
  const [confirm, setConfirm] = useState("");

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.newPassword && form.newPassword !== confirm) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      await API.put("/admin/update", form);
      toast.success("Updated successfully");
      setForm({
        currentPassword: "",
        newEmail: "",
        newPassword: ""
      });
      setConfirm("");
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <form className="link-form" onSubmit={submit}>
      <h3>Admin Settings</h3>
      <input
        type="password"
        name="currentPassword"
        placeholder="Current Password"
        value={form.currentPassword}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="newEmail"
        placeholder="New Email (optional)"
        value={form.newEmail}
        onChange={handleChange}
      />
      <input
        type="password"
        name="newPassword"
        placeholder="New Password (optional)"
        value={form.newPassword}
        onChange={handleChange}
      />
      <input
        type="password"
        placeholder="Confirm New Password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />
      <button type="submit">Update</button>
    </form>
  );
};

export default AdminSettings;