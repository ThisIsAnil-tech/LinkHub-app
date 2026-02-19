import React, { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import LinkCard from "../components/LinkCard";
import "../styles/global.css";
import { motion } from "framer-motion";
import Loader from "../components/Loader";
import SkeletonCard from "../components/SkeletonCard";
import FloatingAdd from "../components/FloatingAdd";

const Home = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const fetchLinks = async () => {
    try {
      const res = await API.get("/links");
      setLinks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Navbar />
      <div className="container">
        <h1 className="page-title">Anil's Links Here</h1>
        <input
          placeholder="Search links..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option>All</option>
          <option>General</option>
          <option>Social</option>
          <option>Work</option>
          <option>Portfolio</option>
        </select>
        <div className="cards-container">
          {loading
            ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
            : links
                .filter(l => l.visible)
                .filter(l => categoryFilter === "All" || l.category === categoryFilter)
                .filter(l => l.siteName.toLowerCase().includes(search.toLowerCase()))
                .map(link => <LinkCard key={link._id} link={link} />)
          }
        </div>
      </div>
      <FloatingAdd />
    </motion.div>
  );
};

export default Home;