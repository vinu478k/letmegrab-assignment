const express = require('express');
require('dotenv').config();

const db = require('./models');
const sequelize = db.sequelize;

const authRoutes = require('./routes/auth.Route');
const userRoutes = require('./routes/user.Route');
const sellerRoutes = require('./routes/seller.Route');

const app = express();
app.use(express.json());

app.use('/api/auth',authRoutes)
app.use('/api/user',userRoutes)
app.use('/api/seller',sellerRoutes)

const port = process.env.PORT || 3000;
sequelize.sync({alter: true}).then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}).catch(err => {
  console.error('Unable to connect to the database:', err);
});



