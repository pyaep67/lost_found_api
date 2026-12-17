const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')
require('dotenv').config()
const app = express()

app.use(cors())
app.use(express.json())

const connection =
mysql.createConnection(process.env.DATABASE_URL)

app.get('/', (req, res) => {
   res.send('Campus Lost and Found API')
})

app.get('/items', (req, res) => {
  connection.query(
    'SELECT * FROM items ORDER BY id DESC',
    function (err, results, fields) {
      if (err) {
        console.error('Error in GET /items:', err);
        res.status(500).send('Error getting items');
      } else {
        res.send(results)
      }
    }
  )
})

app.get('/items/type/:type', (req, res) => {
  const type = req.params.type;
  connection.query(
    'SELECT * FROM items WHERE `type` = ? ORDER BY id DESC', [type],
    function (err, results, fields) {
      if (err) {
        console.error('Error in GET /items/type:', err);
        res.status(500).send('Error getting items');
      } else {
        res.send(results)
      }
    }
  )
})

app.get('/items/:id', (req, res) => {
  const id = req.params.id;
  connection.query(
    'SELECT * FROM items WHERE id = ?', [id],
    function (err, results, fields) {
      if (err) {
        console.error('Error in GET /items/:id:', err);
        res.status(500).send('Error getting item');
      } else {
        res.send(results)
      }
    }
  )
})

app.post('/items', (req, res) => {
  connection.query(
    'INSERT INTO `items` (`title`, `description`, `category`, `location`, `contact`, `image`, `type`, `status`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [req.body.title, req.body.description, req.body.category, req.body.location, req.body.contact, req.body.image, req.body.type, req.body.status],
    function (err, results, fields) {
      if (err) {
        console.error('Error in POST /items:', err);
        res.status(500).send('Error adding item');
      } else {
        res.status(200).send(results);
      }
    }
  )
})

app.put('/items', (req, res) => {
  connection.query(
    'UPDATE `items` SET `title`=?, `description`=?, `category`=?, `location`=?, `contact`=?, `image`=?, `status`=? WHERE id =?',
    [req.body.title, req.body.description, req.body.category, req.body.location, req.body.contact, req.body.image, req.body.status, req.body.id],
    function (err, results, fields) {
      if (err) {
        console.error('Error in PUT /items:', err);
        res.status(500).send('Error updating item');
      } else {
        res.status(200).send(results);
      }
    }
  )
})

app.delete('/items', (req, res) => {
  connection.query(
    'DELETE FROM `items` WHERE id =?',
    [req.body.id],
    function (err, results, fields) {
      if (err) {
        console.error('Error in DELETE /items:', err);
        res.status(500).send('Error deleting item');
      } else {
        res.status(200).send(results);
      }
    }
  )
})

app.listen(process.env.PORT || 3000, () => {
   console.log('CORS-enabled web server listening on port 3000')
})

module.exports = app;
