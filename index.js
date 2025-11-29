const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());


const getRoutes = require('./get');
const postRoutes = require('./post');
const putRoutes = require('./put');
const deleteRoutes = require('./delete'); 


app.use(getRoutes);
app.use(postRoutes);
app.use(putRoutes);
app.use(deleteRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});