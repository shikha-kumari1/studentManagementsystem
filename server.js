const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/students", require("./routes/students"));
app.use("/api/courses", require("./routes/courses"));
app.use("/api/enrollments", require("./routes/enrollments"));

app.get("/api/health", (req, res) => {
  res.json({ message: "Server running" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
