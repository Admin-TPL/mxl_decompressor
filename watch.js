const chokidar = require('chokidar');
const fs = require('fs');
const { extractMusicXML } = require('./mxl');
const path = require('path');

const INPUT_DIR = path.join(__dirname, 'inputs');
const OUTPUT_DIR = path.join(__dirname, 'outputs');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR);
}

async function decompressMXL(inputFile) {
  const outputFile = path.join(OUTPUT_DIR, path.basename(inputFile, '.mxl') + '.xml');
  try {
    const xml = await extractMusicXML(inputFile);
    fs.writeFile(outputFile, xml, err => {
      if (err) return console.error('Write error:', err);
      console.log(`Extracted: ${inputFile} -> ${outputFile}`);
    });
  } catch (err) {
    console.error('Error processing', inputFile, err);
  }
}

const watcher = chokidar.watch(INPUT_DIR, { persistent: true });

watcher.on('add', filePath => {
  if (path.extname(filePath) === '.mxl') {
    decompressMXL(filePath);
  }
});

console.log(`Watching for .mxl files in ${INPUT_DIR}...`);
