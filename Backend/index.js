const express = require('express');
const cors = require('cors');
require('dotenv').config();

const siswaRoutes = require('./routes/siswaRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// ping / test
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'CRUD data_siswa' });
});

// mount route siswa
app.use('/api/siswa', siswaRoutes);

// run server
const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
