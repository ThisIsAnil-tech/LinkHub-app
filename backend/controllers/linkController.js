const { readDB, writeDB } = require("../utils/fileDB");
const fs = require("fs");
const path = require("path");

exports.getLinks = async (req, res) => {
  try {
    const db = readDB();
    res.json(db.links);
  } catch (error) {
    res.status(500).json({ message: "Error reading links" });
  }
};

exports.addLink = async (req, res) => {
  try {
    const { siteName, username, profileLink, category, visible } = req.body;
    const db = readDB();
    const logoPath = req.file
      ? `/logos/${req.file.filename}`
      : "";
    const newLink = {
      _id: Date.now().toString(),
      siteName,
      username,
      profileLink,
      logoUrl: logoPath,
      category: category || "General",
      visible: visible !== "false",  
      clicks: 0,
      createdAt: new Date()
    };
    db.links.unshift(newLink);
    writeDB(db);
    res.status(201).json(newLink);
  } catch (err) {
    res.status(500).json({ message: "Error saving link" });
  }
};

exports.deleteLink = (req, res) => {
  try {
    const db = readDB();
    const index = db.links.findIndex(
      l => l._id === req.params.id
    );
    if (index === -1)
      return res.status(404).json({message:"Not found"});
    const link = db.links[index];
    if (link.logoUrl) {
      const filePath = path.join(
        __dirname,
        "..",
        link.logoUrl
      );
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    db.links.splice(index,1);
    writeDB(db);
    res.json({message:"Deleted"});
  } catch (err) {
    res.status(500).json({message:"Delete failed"});
  }
};

exports.trackClick = (req, res) => {
  try {
    const db = readDB();
    const link = db.links.find(l => l._id === req.params.id);
    if (!link) {
      return res.status(404).json({message:"Link not found"});
    }
    link.clicks = (link.clicks || 0) + 1;
    writeDB(db);
    res.json({ok:true});
  } catch (err) {
    res.status(500).json({message:"Click track failed"});
  }
};