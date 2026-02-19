const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "../storage/db.json");

const readDB = () => {
  try {
    const data = fs.readFileSync(dbPath,"utf-8");
    return JSON.parse(data || '{"links":[]}');
  } catch {
    return { links: [] };
  }
};

const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

module.exports = { readDB, writeDB };