// add.js - drops products (if present), creates unique index on id, inserts 3 documents
module.exports = {
  addProducts: async function(db){
    const col = db.collection('products');

    // Drop if exists (prevents duplicates)
    try {
      await col.drop();
      console.log('Dropped existing products collection.');
    } catch (e) {
      // ignore if collection doesn't exist
    }

    // Ensure id field is unique
    try {
      await col.createIndex({ id: 1 }, { unique: true });
    } catch(e){
      // ignore index errors
    }

    const docs = [
      // workshop wants id, name, price, type, description — we'll include units too
      { id: 1, name: 'Blue T-shirt', description: 'Cotton, size M', price: 19.99, units: 50, type: 'clothing' },
      { id: 2, name: 'Wireless Mouse', description: 'Optical mouse', price: 29.95, units: 30, type: 'electronics' },
      { id: 3, name: 'Coffee Mug', description: 'Ceramic 300ml', price: 9.50, units: 100, type: 'kitchen' }
    ];

    const result = await col.insertMany(docs);
    console.log(`Inserted ${result.insertedCount} products.`);
  }
};
