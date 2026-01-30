const express = require("express");
const workingHours = require("./middleware");
const path = require("path");

const app = express();

// Apply middleware
app.use(workingHours);

// Serve Vite build folder
app.use(express.static(path.join(__dirname, "../client/dist")));

// Catch-all route for SPA
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

const PORT = 5000;

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
