const express = require("express");
const Blog = require("./models/blog");
const app = express();
app.use(express.static("public"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
const Dburl =
  "mongodb+srv://manimacharla:kramp1122@mani-cluster.qhlkinc.mongodb.net/manidb";

const mongoose = require("mongoose");

app.get("/create", (req, res) => {
  res.render("create");
});
app.get("/blogs", (req, res) => {
  const blog = new Blog({
    title: "mani",
    snippet: "kramp",
    body: "rampge",
  });

  Blog.find()
    .then((result) => {
      res.send(result);
    })
    .catch((err) => {
      console.log(err);
    });
});

mongoose
  .connect(Dburl)
  .then(() =>
    app.listen(3000, "localhost", () => {
      console.log("server running");
    }),
  )
  .catch((err) => console.log(err));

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
      console.log(result);
      res.render("details", { title: result.title, respond: result.body });
    })
    .catch((err) => {
      console.log(err);
    });
});

app.post("/blogs", (req, res) => {
  const blogs = new Blog(req.body);
  blogs
    .save()
    .then((result) => {
      res.redirect("index");
    })
    .catch((err) => {
      console.log(err);
    });
});
