const Blog = require("../models/blogs");

const blog_index = (req, res) => {
  Blog.find()
    .sort({ createdAt: -1 })
    .then((result) =>
      res.render("index", { title: "All blogs", blogs: result }),
    )
    .catch((err) => {
      console.log(err);
      res.status(500).send("Error retrieving blogs");
    });
};

const blog_create_post = async (req, res) => {
  try {
    const { title, snippet, body } = req.body;
    await Blog.create({ title, snippet, body });
    res.redirect("/blogs");
  } catch (err) {
    console.log(err);
    res.status(500).render("create", { title: "Create blog" });
  }
};

const blog_createPage = (req, res) => {
  res.render("./blogs/create", { title: "Create blog" });
};

const blog_details = (req, res) => {
  const id = req.params.id;
  const blog = Blog.findById(id)
    .then((result) => {
      res.render("./blogs/details", { blog: result, title: `${result.title}` });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).render("404", { title: "404" });
    });
};

const blog_delete = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.status(500).send("could not delete");
  }
};

module.exports = {
  blog_index,
  blog_create_post,
  blog_createPage,
  blog_details,
  blog_delete,
};
