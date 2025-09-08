const { extractMusicXML } = require('./mxl');
const fs = require('fs');

// Usage: node main.js <input.mxl> <output.xml>
const [,, inputPath, outputPath] = process.argv;
if (!inputPath || !outputPath) {
  console.error('Usage: node main.js <input.mxl> <output.xml>');
  process.exit(1);
}

extractMusicXML(inputPath)
  .then(xml => {
    fs.writeFileSync(outputPath, xml, 'utf8');
    console.log('Extracted main MusicXML to', outputPath);
  })
  .catch(err => {
    console.error('Error:', err.message);
    process.exit(1);
  });