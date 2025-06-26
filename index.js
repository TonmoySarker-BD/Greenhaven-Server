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
        // This awaits need to comment out before deploying to Vercel
        // uncomment it when you want to run locally
        //await client.connect();


        const tipsCollection = client.db('GardenHeaven').collection('tips');
        const gardenersCollection = client.db('GardenHeaven').collection('gardeners');
        const projectsCollection = client.db('GardenHeaven').collection('CommunityProjects');
        const eventsCollection = client.db('GardenHeaven').collection('events');

        // Get all events
        app.get('/events', async (req, res) => {
            const query = {};
            const cursor = eventsCollection.find(query);
            const events = await cursor.toArray();
            res.send(events);
        });

        // Get all community projects
        // app.get('/community-projects', async (req, res) => {
        //     const query = {};
        //     const cursor = projectsCollection.find(query);
        //     const projects = await cursor.toArray();
        //     res.send(projects);
        // });

        // Get 3 random community projects
        app.get('/community-projects', async (req, res) => {
            const query = {};
            const cursor = projectsCollection.find(query);
            const projects = await cursor.toArray();
            const randomProjects = [];
            while (randomProjects.length < 3 && projects.length > 0) {
                const randomIndex = Math.floor(Math.random() * projects.length);
                randomProjects.push(projects[randomIndex]);
                projects.splice(randomIndex, 1);
            }
            res.send(randomProjects);
        });

        // get 6 random active gardeners
        app.get('/featured-gardeners', async (req, res) => {
            const query = { status: 'active' };
            const cursor = gardenersCollection.find(query);
            const gardeners = (await cursor.toArray()).slice(0, 8);
            // const randomGardeners = [];
            // while (randomGardeners.length < 6 && gardeners.length > 0) {
            //     const randomIndex = Math.floor(Math.random() * gardeners.length);
            //     randomGardeners.push(gardeners[randomIndex]);
            //     gardeners.splice(randomIndex, 1);
            // }
            res.send(gardeners);
        });

        // Get first 6 active gardeners
        // app.get('/featured-gardeners', async (req, res) => {
        //     const query = { status: 'active' };
        //     const cursor = gardenersCollection.find(query).limit(6);
        //     const gardeners = await cursor.toArray();
        //     res.send(gardeners);
        // });


        // Get all gardeners
        app.get('/gardeners', async (req, res) => {
            const query = {};
            const cursor = gardenersCollection.find(query);
            const gardeners = await cursor.toArray();
            res.send(gardeners);
        });


        // Get all tips
        app.get('/tips', async (req, res) => {
            //   const query = {};
            //   const cursor = tipsCollection.find(query);
            //   const tips = await cursor.toArray();
            const result = await tipsCollection.find().toArray();
            res.send(result);
        });

        // get 6 most liked tips
        app.get('/trending-tips', async (req, res) => {
            const query = {};
            const cursor = tipsCollection.find(query).sort({ likes: -1 }).limit(8);
            const tips = await cursor.toArray();
            res.send(tips);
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

        // Update a tip by ID
        app.put('/tips/:id', async (req, res) => {
            try {
                const id = req.params.id;
                const filter = { _id: new ObjectId(id) };
                const options = { upsert: false };
                const updatedTip = req.body;
                const updateDoc = {
                    $set: {
                        title: updatedTip.title,
                        plantType: updatedTip.plantType,
                        difficulty: updatedTip.difficulty,
                        description: updatedTip.description,
                        image: updatedTip.image,
                        category: updatedTip.category,
                        availability: updatedTip.availability,
                        tags: updatedTip.tags,
                    }
                };

                const result = await tipsCollection.updateOne(filter, updateDoc, options);
                res.send(result);
            } catch (error) {
                console.error('Error updating tip:', error);
                res.status(500).send({ message: 'Failed to update tip', error });
            }
        });

        // Delete a tip by ID
        app.delete('/tips/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await tipsCollection.deleteOne(query);
            res.send(result);
        });


        // --- Like a tip ---
        app.patch('/tips/:id/like', async (req, res) => {
            const id = req.params.id;
            if (!ObjectId.isValid(id)) {
                return res.status(400).send({ message: 'Invalid tip ID format' });
            }
            const filter = { _id: new ObjectId(id) };
            const updateDoc = {
                $inc: { likes: 1 },
            };
            const result = await tipsCollection.updateOne(filter, updateDoc);
            if (result.matchedCount === 0) {
                return res.status(404).send({ message: 'Tip not found' });
            }
            if (result.modifiedCount === 0 && result.matchedCount === 1) {
            }
            res.send({ message: 'Tip liked successfully', modifiedCount: result.modifiedCount });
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
