// update.js - example update: change price and units for id=2
module.exports = {
  updateProduct: async function(db){
    const col = db.collection('products');
    const filter = { id: 2 }; // update product with id = 2
    const update = { $set: { price: 24.99, units: 25, description: 'Optical wireless mouse' } };
    const res = await col.updateOne(filter, update);
    console.log(`Matched ${res.matchedCount}, Modified ${res.modifiedCount} (id=2).`);
  }
};
