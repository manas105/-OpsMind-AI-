const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// Storage engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }
});

// Allow only PDFs
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext === ".pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed!"), false);
  }
};

const upload = multer({ storage, fileFilter });

// POST /upload
router.post("/", upload.single("pdf"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: "error",
        message: "No file uploaded"
      });
    }

    return res.json({
      status: "success",
      fileId: req.file.filename,
      filePath: req.file.path,
      message: "PDF uploaded successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: "Upload error"
    });
  }
});

module.exports = router;
