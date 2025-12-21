const path = require('path');
const { parsePdf, chunkText } = require('../Backend/src/utils/pdfParser');

async function testPdfParsing() {
  try {
    // For testing, use a sample text instead of parsing PDF (since no PDF available)
    const sampleText = `This is a sample PDF text extracted from a document. It contains various information about the user, including their name, contact details, education, work experience, skills, and projects. The text is long enough to test the chunking functionality with overlaps. We need to ensure that the chunks are created properly with the specified size and overlap parameters. This will help in processing large documents by breaking them into manageable pieces for further analysis or embedding. The chunking should preserve word boundaries where possible to maintain readability and context.`;

    console.log('Using sample text for testing...');
    console.log('Text length:', sampleText.length);

    console.log('\nChunking text...');
    const chunks = chunkText(sampleText, 100, 20); // Smaller size for testing
    console.log('Number of chunks:', chunks.length);
    chunks.forEach((chunk, index) => {
      console.log(`Chunk ${index + 1}:`, chunk);
    });

    // Uncomment below to test PDF parsing if a PDF is available
    /*
    console.log('Parsing PDF...');
    const text = await parsePdf(samplePdfPath);
    console.log('Extracted text length:', text.length);
    console.log('First 500 characters:', text.substring(0, 500));
    */

  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

// Run the test
testPdfParsing();