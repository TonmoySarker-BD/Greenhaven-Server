const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json()); // Required to parse JSON bodies

// MongoDB connection URI
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.gz4c6b3.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    const tipsCollection = client.db('GardenHeaven').collection('tips');

    // Get all tips
    app.get('/tips', async (req, res) => {
    //   const query = {};
    //   const cursor = tipsCollection.find(query);
    //   const tips = await cursor.toArray();
    const result = await tipsCollection.find().toArray();
      res.send(result);
    });

    // Get a single tip by ID
    app.get('/tips/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await tipsCollection.findOne(query);
      res.send(result);
    });


    // Post new tips
    app.post('/tips', async (req, res) => {
      const newTip = req.body;
      const result = await tipsCollection.insertOne(newTip);
      res.send(result);
    });

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}

run().catch(console.dir);

app.get('/', (req, res) => {
  res.send("Garden Heaven is Running...");
});

app.listen(port, () => {
  console.log(`Garden Heaven is Running on port ${port}`);
});
