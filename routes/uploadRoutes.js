const express = require("express");
const router = express.Router();

const upload = require("../middleware/multerConfig");
const { uploadProfileImage } = require("../controllers/uploadController");

router.post("/upload-profile", upload.single("profileImage"), uploadProfileImage);

module.exports = router;