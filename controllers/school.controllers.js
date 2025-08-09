const pool = require("../config/db.config");

const haversine = require("../utils/distance");

exports.addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;
    const [result] = await pool.query(
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
      [name, address, latitude, longitude]
    );
    res
      .status(201)
      .json({ message: "School added successfully", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listSchools = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon)
      return res.status(400).json({ error: "Latitude and longitude required" });

    const [schools] = await pool.query("SELECT * FROM schools");

    const sortedSchools = schools
      .map((school) => ({
        ...school,
        distance: haversine(
          parseFloat(lat),
          parseFloat(lon),
          school.latitude,
          school.longitude
        ),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 5);

    res.json(sortedSchools);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
