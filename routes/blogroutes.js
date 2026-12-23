const express = require("express");
const blogController = require("../controllers/blogcontroller");
const router = express.Router();

router.get("/", blogController.blog_index);

router.post("/", blogController.blog_create_post);

router.get("/create", blogController.blog_createPage);

router.get("/:id", blogController.blog_details);

router.post("/:id/delete", blogController.blog_delete);

module.exports = router;
