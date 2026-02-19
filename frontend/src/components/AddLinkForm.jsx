import React, { useState } from "react";
import API from "../api/api";
import "../styles/form.css";
import toast from "react-hot-toast";
import IconButton from "./IconButton";
import addIcon from "../source-img/add-button.png";

const AddLinkForm = ({ onAdded }) => {
  const [form, setForm] = useState({
    siteName: "",
    username: "",
    profileLink: "",
    logo: null,
    category: "General",
    visible: true
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("siteName", form.siteName);
    formData.append("username", form.username);
    formData.append("profileLink", form.profileLink);
    formData.append("category", form.category);
    formData.append("visible", form.visible);
    if (form.logo) {
      formData.append("logo", form.logo);
    }
    try {
      await API.post("/links/add", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Link added!");
      setForm({
        siteName: "",
        username: "",
        profileLink: "",
        logo: null,
        category: "General",
        visible: true
      });
      toast.success("Link added successfully!");
      if (onAdded) onAdded();
    } catch (err) {
      toast.error("Error adding link");
    }
  };

  return (
    <form className="link-form" onSubmit={submitForm}>
      <input
        type="text"
        name="siteName"
        placeholder="Site Name (LinkedIn, GitHub...)"
        value={form.siteName}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={form.username}
        onChange={handleChange}
        required
      />
      <input
        type="url"
        name="profileLink"
        placeholder="Profile Link"
        value={form.profileLink}
        onChange={handleChange}
        required
      />
      <input
        type="file"
        name="logo"
        accept="image/png"
        onChange={(e) => setForm({...form, logo: e.target.files[0]})}
      />
      <select
        value={form.category}
        onChange={(e) => setForm({...form, category: e.target.value})}
      >
        <option>General</option>
        <option>Social</option>
        <option>Work</option>
        <option>Portfolio</option>
      </select>
      <label>
        <input
          type="checkbox"
          checked={form.visible}
          onChange={(e) => setForm({...form, visible: e.target.checked})}
        />
        Visible on public page
      </label>
      <IconButton icon={addIcon} title="Add Link" type="submit" />
    </form>
  );
};

export default AddLinkForm;