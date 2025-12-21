const { getDatabase } = require('../db/mongoClient');

const COLLECTION_NAME = 'chunks';

/**
 * Saves text chunks and their embeddings to the database.
 * @param {string[]} chunks - Array of text chunks.
 * @param {number[][]} embeddings - Array of embedding vectors corresponding to chunks.
 * @param {string} fileId - The ID of the file the chunks belong to.
 */
async function saveChunksToDB(chunks, embeddings, fileId) {
  try {
    const db = getDatabase();
    const collection = db.collection(COLLECTION_NAME);

    if (chunks.length !== embeddings.length) {
      throw new Error('Chunks and embeddings arrays must have the same length.');
    }

    const documents = chunks.map((chunk, index) => ({
      fileId,
      chunkIndex: index,
      text: chunk,
      embedding: embeddings[index]
    }));

    const result = await collection.insertMany(documents);
    console.log(`Inserted ${result.insertedCount} chunks for file ${fileId}`);
  } catch (error) {
    throw new Error(`Error saving chunks to DB: ${error.message}`);
  }
}

/**
 * Performs semantic search using vector similarity.
 * @param {number[]} queryEmbedding - The embedding vector for the search query.
 * @param {number} limit - Number of top results to return (default: 5).
 * @returns {Promise<Array>} Array of matching chunks with scores.
 */
async function semanticSearch(queryEmbedding, limit = 5) {
  try {
    const db = getDatabase();
    const collection = db.collection(COLLECTION_NAME);

    const pipeline = [
      {
        $vectorSearch: {
          index: 'vector_index', // Assuming the vector index is named 'vector_index'
          path: 'embedding',
          queryVector: queryEmbedding,
          numCandidates: 100,
          limit: limit
        }
      },
      {
        $project: {
          fileId: 1,
          chunkIndex: 1,
          text: 1,
          score: { $meta: 'vectorSearchScore' }
        }
      }
    ];

    const results = await collection.aggregate(pipeline).toArray();
    return results;
  } catch (error) {
    throw new Error(`Error performing semantic search: ${error.message}`);
  }
}

module.exports = { saveChunksToDB, semanticSearch };