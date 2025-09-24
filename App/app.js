// app.js - connects to MongoDB and runs the module functions in sequence
const { MongoClient } = require('mongodb');
const addModule = require('./add');
const readModule = require('./read');
const updateModule = require('./update');
const removeModule = require('./remove');

const uri = 'mongodb+srv://Shubhamk:Shubhmangill2014@cluster0.psqfief.mongodb.net/'; // local mongo
const client = new MongoClient(uri);

async function main(){
  try{
    await client.connect();
    const db = client.db('mydb'); // workshop uses "mydb"
    console.log('Connected to MongoDB (mydb).');

    // Run modules in sequence. add.js will drop & recreate products to avoid duplicates
    await addModule.addProducts(db);
    console.log('--- After add ---');
    await readModule.readProducts(db);

    await updateModule.updateProduct(db);
    console.log('--- After update ---');
    await readModule.readProducts(db);

    await removeModule.removeProduct(db);
    console.log('--- After remove ---');
    await readModule.readProducts(db);

  } catch(err){
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
