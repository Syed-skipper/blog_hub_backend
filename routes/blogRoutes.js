const express = require("express");
const router = express.Router();
const {
  getAllBlog,
  getBlogById,
  createBlog,
  editBlog,
  deleteBlog,
} = require("../controllers/blogController");
const authenticateToken = require("../middleware/authMiddleWare");

router.get("/", authenticateToken, getAllBlog);
router.get("/:id", authenticateToken, getBlogById);
router.post("/", authenticateToken, createBlog);
router.put("/:id", authenticateToken, editBlog);
router.delete("/:id", authenticateToken, deleteBlog);

module.exports = router;
