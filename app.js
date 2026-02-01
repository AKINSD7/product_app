require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const authRoutes = require('./Middleware/Auth.routes');
const productRoutes = require('./Routes/product.routes');
const todoRoutes = require('./Routes/todo.routes');

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/todos', todoRoutes);


app.get('/', (req, res) => {
  res.send('API running...');
});

mongoose.connect('mongodb://localhost:27017/product_app')
  .then(() => console.log('Connected to DB'))
  .catch(err => console.error(err));

// mongoose.connect("mongodb+srv://Joshua:josh2009stickz@backenddp.ewa54lr.mongodb.net/Node-API?appName=BackendDP")
//   .then(() => {
//     console.log("Connected to MongoDB");
//     // app.listen(5001, () => {
//     //   console.log('Server listening on port 5001');
//     // });
//   })
//   .catch((error) => {
//     console.error("Error connecting to MongoDB:", error);
//   });

app.listen(3000, () => {
  console.log('Server running on port 3000');
});