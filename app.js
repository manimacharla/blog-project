const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/blog");

const blogRoutes = require("./routes/blogRoutes");

const app = express();

// Middleware
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// Database URL
const Dburl =
  "mongodb+srv://manimacharla:kramp1122@mani-cluster.qhlkinc.mongodb.net/manidb";

// Routes

app.get("/", (req, res) => {
  res.redirect("blogs");
});

app.get("/about", (req, res) => {
  res.render("about");
});

// Blog Routing
app.use(blogRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render("404");
});
// Database Connection
mongoose
  .connect(Dburl)
  .then(() => {
    app.listen(3000, "localhost", () => {
      console.log("Server running on http://localhost:3000");
    });
  })
  .catch((err) => console.log(err));
