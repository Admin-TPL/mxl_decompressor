const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { extractMusicXML } = require('./mxl');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.post('/decompress', upload.single('mxl'), async (req, res) => {
  const filePath = req.file.path;
  try {
    const xml = await extractMusicXML(filePath);
    fs.unlink(filePath, () => {}); // Clean up uploaded file
    res.set('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    fs.unlink(filePath, () => {});
    res.status(500).send('Error decompressing file: ' + err.message);
  }
});

app.listen(3000, () => {
  console.log('API server running on http://localhost:3000');
});
