const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const uri = 'mongodb+srv://Shubhamk:Shubhmangill2014@cluster0.psqfief.mongodb.net/';
const client = new MongoClient(uri);

let db;
async function start(){
  await client.connect();
  db = client.db('mydb');
  // ensure unique id index
  await db.collection('products').createIndex({ id: 1 }, { unique: true }).catch(()=>{});
  console.log('Connected to mydb');

  const PORT = 3000;
  app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
}
start().catch(console.error);

/*
Routes:
GET  /api/products           -> list all products
GET  /api/products/:id       -> get a single product by Mongo _id
POST /api/products           -> add new product (checks id duplicates)
PUT  /api/products/:id       -> update product by Mongo _id
DELETE /api/products/:id     -> delete product by Mongo _id
*/

// 1) List all products
app.get('/api/products', async (req, res) => {
  try {
    const items = await db.collection('products').find({}).toArray();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single product by _id
app.get('/api/products/:id', async (req, res) => {
  try {
    const oid = req.params.id;
    const item = await db.collection('products').findOne({ _id: new ObjectId(oid) });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or other error' });
  }
});

// 2) Add new product (check duplicate id)
app.post('/api/products', async (req, res) => {
  try {
    const { id, name, description = '', price = 0, units = 0, type = '' } = req.body;
    if (id == null || name == null) return res.status(400).json({ error: 'id and name required' });

    const col = db.collection('products');
    const existing = await col.findOne({ id: id });
    if (existing) return res.status(409).json({ error: 'Product id already exists' });

    const inserted = await col.insertOne({ id: Number(id), name, description, price: Number(price), units: Number(units), type });
    const doc = await col.findOne({ _id: inserted.insertedId });
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4) Update product by Mongo _id
app.put('/api/products/:id', async (req, res) => {
  try {
    const oid = req.params.id;
    const update = req.body;
    // convert numeric fields if present
    if (update.price) update.price = Number(update.price);
    if (update.units) update.units = Number(update.units);

    const result = await db.collection('products').updateOne({ _id: new ObjectId(oid) }, { $set: update });
    res.json({ matched: result.matchedCount, modified: result.modifiedCount });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or other error' });
  }
});

// 3) Delete product by Mongo _id
app.delete('/api/products/:id', async (req, res) => {
  try {
    const oid = req.params.id;
    const result = await db.collection('products').deleteOne({ _id: new ObjectId(oid) });
    res.json({ deleted: result.deletedCount });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or other error' });
  }
});
