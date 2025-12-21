const fs = require('fs');
const pdfParse = require('pdf-parse');

/**
 * Parses a PDF file and extracts the text content.
 * @param {string} filePath - The path to the PDF file.
 * @returns {Promise<string>} The extracted text from the PDF.
 */
async function parsePdf(filePath) {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    throw new Error(`Error parsing PDF: ${error.message}`);
  }
}

/**
 * Chunks the given text into smaller pieces with optional overlap.
 * @param {string} text - The text to chunk.
 * @param {number} size - The maximum size of each chunk in characters (default: 1000).
 * @param {number} overlap - The number of overlapping characters between chunks (default: 200).
 * @returns {string[]} An array of text chunks.
 */
function chunkText(text, size = 1000, overlap = 200) {
  if (size <= overlap) {
    throw new Error('Chunk size must be greater than overlap.');
  }

  const chunks = [];
  let start = 0;

  while (start < text.length) {
    let end = start + size;
    if (end >= text.length) {
      end = text.length;
      chunks.push(text.slice(start, end));
      break; // End of text
    }

    // Find a good break point near the end (prefer word boundary)
    const lastSpace = text.lastIndexOf(' ', end);
    if (lastSpace > start + size / 2) {
      end = lastSpace;
    }

    chunks.push(text.slice(start, end));
    start = end - overlap;
  }

  return chunks;
}

module.exports = { parsePdf, chunkText };