// read.js - list all products
module.exports = {
  readProducts: async function(db){
    const col = db.collection('products');
    const docs = await col.find({}).toArray();
    console.log('Products in collection:');
    console.log(JSON.stringify(docs, null, 2));
    return docs;
  }
};
