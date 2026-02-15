const express = require("express");
const router = express.Router();
const upload = require("../middlewere/multer");
const { verifyUser } = require("../middlewere/verifiy");

const {
  createBlog,
  getBlog,
  deleteBlog,
  updateBlog,
} = require("../controllers/Blog.contoller");

router.post("/createBlog", verifyUser, upload.array("images"), createBlog);
router.get("/getBlog", getBlog);
router.delete("/deleteBlog/:id", verifyUser, deleteBlog);
router.put("/updateBlog/:id", verifyUser, upload.array("images"), updateBlog);

module.exports = router;
