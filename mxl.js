const AdmZip = require('adm-zip');
const fs = require('fs');
const path = require('path');
const xml2js = require('xml2js');

/**
 * Extracts the main MusicXML file from a .mxl archive and returns its contents as a string.
 * @param {string} mxlPath Path to the .mxl file
 * @returns {Promise<string>} Contents of the main XML file
 */
async function extractMusicXML(mxlPath) {
  const zip = new AdmZip(mxlPath);
  // Find container.xml
  const containerEntry = zip.getEntry('META-INF/container.xml');
  if (!containerEntry) throw new Error('container.xml not found');
  const containerXml = containerEntry.getData().toString('utf8');
  // Parse container.xml to get the main XML file path
  const container = await xml2js.parseStringPromise(containerXml);
  const rootfilePath = container.container.rootfiles[0].rootfile[0]['$']['full-path'];
  const musicXmlEntry = zip.getEntry(rootfilePath);
  if (!musicXmlEntry) throw new Error(`${rootfilePath} not found in archive`);
  return musicXmlEntry.getData().toString('utf8');
}

module.exports = { extractMusicXML };
