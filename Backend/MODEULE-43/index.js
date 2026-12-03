import express from 'express'
import cors from "cors";
const app = express()
const port = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());

app.get('/', (req,res) => {
  res.send('hello world from express.js')
  
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})

const users = [
  { id: 1, name: 'Jhone doe', email: 'jhon@gamil.com' },
  
  { id: 2, name: 'jane smith', email: 'jane.smimith@gmail.com' }
  
]
app.get('/users', (req, res) => {
  res.json(users); 
})

app.post('/users', (req, res) => {
  console.log('data from client', req.body)
  const newUser = req.body;
  newUser.id = users.length + 1;
  users.push(newUser)
  res.send({ success: true, messsege: 'user added sucessfully' });

})

app.get('/about', (req, res) => {
  res.send('about page') 
})

app.get('/contact', (req, res) => {
  res.send ('contact page')
})
