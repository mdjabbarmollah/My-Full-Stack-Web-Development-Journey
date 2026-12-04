import express from "express";
import cors from 'cors';
import 'dotenv/config'
import { MongoClient, ObjectId } from 'mongodb';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const client = new MongoClient(`mongodb+srv://${process.env.DB}:${process.env.DP}@backend-cluster.czuq5mc.mongodb.net/`);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log('Successfully Connected to MongoDB');
    return client;
  }
  catch (err) {
    console.dir(err);
  }
}

const connectedClient = await connectToMongoDB();
const db = connectedClient.db('fru')

const userses = db.collection('usersdata')

app.get('/', (req, res) => {
  res.send('Hello World!');
});  

app.get('/users',async (req, res) => {
  const cursor = userses.find({});
  const allusers = await cursor.toArray();
  res.send (allusers)
})

app.get('/users/:id',async (req, res) => {
  console.log(req.params)
  const id = req.params.id
  const query = { _id: new ObjectId(id) }
  const result = await userses.findOne(query);
  res.send(result)
})
app.delete('/users/:id', async (req, res) => {
  const id = req.params.id
  const query = { _id: new ObjectId(id) }
  const result = await userses.deleteOne(query)  
  res.send(result)
} )
app.post('/fontendusers', async (req, res)=> {
  const newUser = req.body
  const result =await userses.insertOne(newUser)
  console.log('newUser data', newUser)
  res.send(result)
})

app.patch('/users/:id',async (req,res) => {
  const id = req.params.id;
  const newUser = req.body
  console.log('show id', id, 'with data:', newUser);
  const filter = {
    _id: new ObjectId(id)
    
  }
  const options = { upsert: true };

  const updateDoc = {
    $set: {
      name: newUser.name,
      email:newUser.email
    }
  }

  const result = await userses.updateOne(filter, updateDoc, options);
  res.send(result);

})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

