const express = require("express");

const Blog = require("../models/blog");

const router = express.Router();

router.get("/blogs", (req, res) => {
  Blog.find()
    .then((result) => {
      res.render("blogs", { blogs: result });
    })
    .catch((err) => {
      console.log(err);
    });
});
router.get("/blogs/create", (req, res) => {
  res.render("create");
});

router.get("/blogs/:id", (req, res) => {
  const id = req.params.id;

  Blog.findById(id)
    .then((result) => {
      res.render("details", {
        blog: result,
      });
    })
    .catch((err) => {
      console.log(err);
    });
});

router.delete("/blogs/:id", (req, res) => {
  const id = req.params.id;

  Blog.findByIdAndDelete(id)
    .then(() => {
      res.json({ redirect: "/blogs" });
    })
    .catch((err) => {
      console.log(err);
    });
});

router.post("/blogs", (req, res) => {
  const blogs = new Blog(req.body);

  blogs
    .save()
    .then(() => {
      res.redirect("/blogs");
    })
    .catch((err) => {
      console.log(err);
    });
});

module.exports = router;
