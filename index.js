const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.port || 3000;

app.use(cors());
app.get('/', (req, res) =>{
    res.send("Garden Heaven is Running...")
});

app.listen(port, () => {
  console.log(`Garden Heaven is Running on port ${port}`)
})