const express = require('express');

const app = express();

app.use(express.json());

const productsRouter = require('./routes/products');

app.use('/api/products', productsRouter);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
