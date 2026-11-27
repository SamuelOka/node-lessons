const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");
const Blog = require("./models/blogs");
const app = express();

const mongoURI =
  "mongodb://bigsam:3G5SPV3wuFbgtCCx@ac-q3gxenh-shard-00-00.ugppwea.mongodb.net:27017,ac-q3gxenh-shard-00-01.ugppwea.mongodb.net:27017,ac-q3gxenh-shard-00-02.ugppwea.mongodb.net:27017/cluster0?ssl=true&replicaSet=atlas-q48h56-shard-0&authSource=admin";
mongoose
  .connect(mongoURI)
  .then((result) => app.listen(3000))
  .catch((err) => console.log(err));
app.set("view engine", "ejs");
//

// static files
app.get("/add-blog", (req, res) => {
  const blog = new Blog({
    title: "first blog",
    snippet: "Lorem ipsum dolor",
    body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam sit consequuntur sequi dolorem aspernatur soluta voluptas praesentium ex, repudiandae architecto blanditiis quibusdam in assumenda quae qui quis?Aperiam, ratione corporis",
  });
  blog
    .save()
    .then((result) => res.send(result))
    .catch((err) => console.log(err));
});
app.use(express.static("public"));
app.use(morgan("dev"));
app.get("/", (req, res) => {
  const blogs = [
    {
      title: "Finding Samuel",
      snippet: "Lorem ipsum dolor",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam sit consequuntur sequi dolorem aspernatur soluta voluptas praesentium ex, repudiandae architecto blanditiis quibusdam in assumenda quae qui quis?Aperiam, ratione corporis",
    },
    {
      title: "Finding Ade",
      snippet: "Lorem ipsum dolor",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam sit consequuntur sequi dolorem aspernatur soluta voluptas praesentium ex, repudiandae architecto blanditiis quibusdam in assumenda quae qui quis?Aperiam, ratione corporis",
    },
    {
      title: "Finding Ayo",
      snippet: "Lorem ipsum dolor",
      body: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam sit consequuntur sequi dolorem aspernatur soluta voluptas praesentium ex, repudiandae architecto blanditiis quibusdam in assumenda quae qui quis?Aperiam, ratione corporis",
    },
  ];
  res.render("index", { title: "Home", blogs });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About" });
});

app.get("/blogs/create", (req, res) => {
  res.render("create", { title: "Create a new blog" });
});

app.use((req, res) => {
  res.status(404).render("404");
});
