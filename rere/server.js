const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// GET PRODUCTS
app.get('/api/products', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./data/products.json'));
  res.json(data);
});

// ADD PRODUCT
app.post('/api/products', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./data/products.json'));
  data.push(req.body);
  fs.writeFileSync('./data/products.json', JSON.stringify(data, null, 2));
  res.json({ message: 'Product added' });
});

// DELETE PRODUCT
app.delete('/api/products/:id', (req, res) => {
  let data = JSON.parse(fs.readFileSync('./data/products.json'));
  data = data.filter(p => p.id !== req.params.id);
  fs.writeFileSync('./data/products.json', JSON.stringify(data, null, 2));
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => console.log('Server jalan di http://localhost:3000'));