const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { readAdmins, writeAdmins } = require("../utils/adminDB");

exports.registerAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = readAdmins();
    const exists = db.admins.find(a => a.email === email);
    if (exists) {
      return res.status(400).json({ message: "Admin already exists" });
    }
    const hashed = await bcrypt.hash(password, 10);
    const newAdmin = {
      _id: Date.now().toString(),
      email,
      password: hashed,
      createdAt: new Date()
    };
    db.admins.push(newAdmin);
    writeAdmins(db);
    res.json({ message: "Admin created" });
  } catch (err) {
    res.status(500).json({ message: "Error creating admin" });
  }
};

exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = readAdmins();
    const admin = db.admins.find(
      a => a.email.toLowerCase() === email.toLowerCase()
    );
    console.log("LOGIN BODY:", req.body);
    if (!admin) {
      return res.status(401).json({ message: "Invalid email" });
    }
    const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      return res.status(401).json({ message: "Wrong password" });
    }
    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: "Login error" });
  }
};

exports.updateAdmin = async (req, res) => {
  try {
    const { currentPassword, newEmail, newPassword } = req.body;
    const db = readAdmins();
    const admin = db.admins.find(a => a.email === req.admin.email);
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    const match = await bcrypt.compare(currentPassword, admin.password);
    if (!match) {
      return res.status(401).json({ message: "Wrong current password" });
    }
    if (newEmail && newEmail.trim() !== "") {
      admin.email = newEmail;
    }
    if (newPassword && newPassword.trim() !== "") {
      admin.password = await bcrypt.hash(newPassword, 10);
    }
    writeAdmins(db);
    res.json({ message: "Admin updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
};