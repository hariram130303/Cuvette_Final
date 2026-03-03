require('dotenv').config();
const connectDB = require('../config/db');
const Chef = require('../models/Chef');
const MenuItem = require('../models/MenuItem');
const Table = require('../models/Table');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/restaurant_app';

const seed = async () => {
  await connectDB(MONGO_URI);
  await Chef.deleteMany({});
  await MenuItem.deleteMany({});
  await Table.deleteMany({});

  const chefs = ['Manesh','Pritam','Yash','Tenzen'].map(name => ({ name }));
  await Chef.insertMany(chefs);

  const categories = ['Burger','Pizza','Drinks','Fries','Veggies'];
  const menu = [];
  for (let i=1;i<=30;i++) {
    menu.push({
      name: `Item ${i}`,
      description: `Delicious item ${i}`,
      price: Math.floor(Math.random()*300)+50,
      averagePreparationTime: Math.floor(Math.random()*10)+5,
      category: categories[i % categories.length],
      stock: 50
    });
  }
  await MenuItem.insertMany(menu);

  // tables 1..30
  const sizes = [2,4,6,8];
  const tables = [];
  for (let i=1;i<=30;i++) {
    tables.push({
      tableNumber: i,
      size: sizes[i % sizes.length],
      reserved: false
    });
  }
  await Table.insertMany(tables);

  console.log('Seeded DB');
  process.exit(0);
};

seed();
