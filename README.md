# MXL Decompressor

A Node.js utility for extracting and decompressing MusicXML files from .mxl archives.

## Overview

This tool provides multiple ways to extract MusicXML content from compressed .mxl files:
- Command-line interface for one-time extraction
- File watcher for automatic processing of files added to an input directory
- HTTP API server for web-based decompression

## Installation

```bash
npm install
```

## Usage

### Command Line

Extract a single .mxl file to XML:

```bash
node main.js <input.mxl> <output.xml>
```

Example:
```bash
node main.js inputs/beethoven-piano-sonata-no-14-moonlight.mxl outputs/moonlight.xml
```

### File Watcher

Automatically process .mxl files added to the `inputs` directory:

```bash
node watch.js
```

This will monitor the `inputs` directory and automatically extract any .mxl files to the `outputs` directory.

### HTTP API Server

Start the web server:

```bash
npm start
# or
node server.js
```

The server will run on `http://localhost:3000`

**Endpoint:**
- `POST /decompress` - Upload a .mxl file and receive the extracted XML content

Example using curl:
```bash
curl -X POST -F "mxl=@your-file.mxl" http://localhost:3000/decompress
```

## Project Structure

```
mxl_decompressor/
├── inputs/          # Directory for input .mxl files (file watcher mode)
├── outputs/         # Directory for extracted XML files (file watcher mode)
├── main.js          # Command-line interface
├── mxl.js           # Core MXL extraction logic
├── server.js        # HTTP API server
├── watch.js         # File watcher implementation
├── package.json     # Node.js dependencies and scripts
└── README.md        # This file
```

## Dependencies

- `adm-zip`: For handling ZIP/MXL file extraction
- `xml2js`: For parsing XML container files
- `chokidar`: For file system watching
- `express` & `multer`: For HTTP API server (Note: these may need to be added to package.json if using server.js)

## How it Works

MXL files are compressed archives containing MusicXML data. The extraction process:

1. Opens the .mxl file as a ZIP archive
2. Locates and reads `META-INF/container.xml` to find the main MusicXML file
3. Extracts the referenced XML file from the archive
4. Returns the XML content as a string

## License

ISC
