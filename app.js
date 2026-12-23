const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");

const blogRoutes = require("./routes/blogroutes");
const app = express();
app.use(express.static("public"));
app.use(morgan("dev"));
const mongoURI =
  "mongodb://bigsam:3G5SPV3wuFbgtCCx@ac-q3gxenh-shard-00-00.ugppwea.mongodb.net:27017,ac-q3gxenh-shard-00-01.ugppwea.mongodb.net:27017,ac-q3gxenh-shard-00-02.ugppwea.mongodb.net:27017/cluster0?ssl=true&replicaSet=atlas-q48h56-shard-0&authSource=admin";

app.set("view engine", "ejs");
//

mongoose
  .connect(mongoURI)
  .then(
    console.log("Connected to MongoDB"),
    app.listen(3000, () => console.log("Server is running on port 3000")),
  )
  .catch((err) => console.log(err));

// Middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.redirect("/blogs");
});

app.get("/about", (req, res) => {
  res.render("./blogs/about", { title: "About" });
});

app.use("/blogs", blogRoutes);
app.use((req, res) => {
  res.status(404).render("404", { title: "404" });
});
