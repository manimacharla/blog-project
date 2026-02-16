const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/blog");

const app = express();

// Middleware
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// Database URL
const Dburl =
  "mongodb+srv://manimacharla:kramp1122@mani-cluster.qhlkinc.mongodb.net/manidb";

// Routes

app.get("/create", (req, res) => {
  res.render("create");
});

app.get("/blogs", (req, res) => {
  Blog.find()
    .then((result) => {
      res.send(result);
    })
    .catch((err) => {
      console.log(err);
    });
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.get("/index", (req, res) => {
  Blog.find()
    .then((result) => {
      res.render("index", { blogs: result });
    })
    .catch((err) => {
      console.log(err);
    });
});

app.get("/index/:id", (req, res) => {
  const id = req.params.id;

  Blog.findById(id)
    .then((result) => {
      res.render("details", {
        title: result.title,
        respond: result.body,
      });
    })
    .catch((err) => {
      console.log(err);
    });
});

app.post("/blogs", (req, res) => {
  const blogs = new Blog(req.body);

  blogs
    .save()
    .then(() => {
      res.redirect("/index");
    })
    .catch((err) => {
      console.log(err);
    });
});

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
