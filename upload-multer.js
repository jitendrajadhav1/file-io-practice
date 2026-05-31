const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();

// storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname); // actual file name
    }
});

const upload = multer({ storage });

app.post('/upload', upload.single('upload'), (req, res) => {
    res.json({
        message: 'File uploaded!',
        fileName: req.file.filename
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));