require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const productRoutes = require('./routes/productRoutes')
const customerRoutes = require('./routes/customerRoutes')
const orderRoutes = require('./routes/orderRoutes')

const app = express();
app.use(bodyParser.json());

const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGO_URL;

//Connecting to Database
mongoose.connect(MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(err));

//Mounting the routers to API
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);

//Starting the server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
