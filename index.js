// const express = require("express");
// const multer = require("multer");
import express from 'express'
import  multer from 'multer'

const app = express();
app.use(express.static("public"));

// const upload = multer({
//   dest: "uploads/",
//   limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
//   fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
// });

//------
const extensions = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/gif": ".gif",
  "image/webp": ".webp",
};

const storage = multer.diskStorage({
  destination: "uploads/", // created automatically when given as a string
  filename: (req, file, cb) => {
    cb(null, crypto.randomUUID() + extensions[file.mimetype]);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, Object.hasOwn(extensions, file.mimetype)),
});

//-------
app.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No image received" });
  res.json({ filename: "Home", size: req.file.size });
});

app.listen(8000, () => console.log("http://localhost:8000"));