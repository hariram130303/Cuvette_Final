require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/restaurant_app';
connectDB(MONGO_URI);

// routes
app.use('/api/menu', require('./routes/menu'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/tables', require('./routes/tables'));
app.use('/api/chefs', require('./routes/chefs'));
app.use('/api/analytics', require('./routes/analytics'));

app.get('/', (req, res) => res.send('Restaurant API is up'));

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
