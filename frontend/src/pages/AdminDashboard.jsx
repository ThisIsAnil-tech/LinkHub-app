import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import AddLinkForm from "../components/AddLinkForm";
import LinkCard from "../components/LinkCard";
import API from "../api/api";
import "../styles/admin.css";
import logoutIcon from "../source-img/logout.png";
import IconButton from "../components/IconButton";
import AdminSettings from "../components/AdminSettings";
import UISettings from "../components/UISettings";
import Loader from "../components/Loader";
import SkeletonCard from "../components/SkeletonCard";
import Analytics from "../components/Analytics";

const AdminDashboard = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLinks = async () => {
    try {
      const res = await API.get("/links");
      const sorted = res.data.sort(
        (a, b) => (b.clicks || 0) - (a.clicks || 0)
      );
      setLinks(sorted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const logout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/";
  };

  return (
    <div>
      <Navbar />
      <AdminSettings />
      <Analytics links={links}/>
      <div className="admin-wrapper">
        <div className="admin-top">
          <h1>Admin Dashboard</h1>
          <IconButton
            icon={logoutIcon}
            title="Logout"
            onClick={logout}
          />
        </div>
        <UISettings />
        <AddLinkForm onAdded={fetchLinks} />
        <div className="cards-container">
          {loading
            ? [...Array(4)].map((_, i) => (
                <SkeletonCard key={i}/>
              ))
            : links.map(link => (
                <LinkCard
                  key={link._id}
                  link={link}
                  onDelete={fetchLinks}
                />
              ))
          }
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;