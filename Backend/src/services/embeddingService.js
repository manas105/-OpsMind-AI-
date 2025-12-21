const { GoogleGenerativeAI } = require('@google/generative-ai');

const apiKey = process.env.EMBEDDING_API_KEY;
const modelName = process.env.EMBEDDING_MODEL || 'text-embedding-004';

if (!apiKey) {
  throw new Error('EMBEDDING_API_KEY is required in environment variables.');
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: modelName });

/**
 * Generates an embedding vector for the given text using Google AI.
 * @param {string} text - The text to embed.
 * @returns {Promise<number[]>} The embedding vector.
 */
async function getEmbedding(text) {
  try {
    const result = await model.embedContent(text);
    return result.embedding.values;
  } catch (error) {
    throw new Error(`Error generating embedding: ${error.message}`);
  }
}

/**
 * Generates embeddings for an array of text chunks.
 * @param {string[]} chunks - Array of text chunks.
 * @returns {Promise<number[][]>} Array of embedding vectors.
 */
async function embedChunks(chunks) {
  try {
    const embeddings = await Promise.all(chunks.map(chunk => getEmbedding(chunk)));
    return embeddings;
  } catch (error) {
    throw new Error(`Error embedding chunks: ${error.message}`);
  }
}

module.exports = { getEmbedding, embedChunks };