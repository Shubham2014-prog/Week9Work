// remove.js - example delete: remove product with id = 3
module.exports = {
  removeProduct: async function(db){
    const col = db.collection('products');
    const res = await col.deleteOne({ id: 3 });
    console.log(`Deleted ${res.deletedCount} product(s) (id=3).`);
  }
};
