require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const weatherRoutes = require('./routes/weatherRoutes');
const externalRoutes = require('./routes/externalRoutes');

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).send('API da estação meteorológica online');
});

app.use('/api/weather', weatherRoutes);
app.use('/api/external', externalRoutes);

const port = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(port);
  } catch (error) {
    process.exit(1);
  }
};

startServer();
