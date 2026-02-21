require('dotenv').config();
const express = require('express');
const bodyParser = require('express').json;
const authRoutes = require('./routes/auth');
const { initDb } = require('./models/db');

const app = express();
app.use(bodyParser());

app.use('/api/auth', authRoutes);
const apiRoutes = require('./routes/index');
app.use('/api', apiRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'internal_server_error' });
});

const port = process.env.PORT || 4000;
initDb().then(() => {
  // start scoring worker
  const scoringWorker = require('./workers/scoringWorker');
  scoringWorker.start(2000);
  app.listen(port, () => console.log(`Backend listening on ${port}`));
}).catch(err => {
  console.error('DB init failed', err);
  process.exit(1);
});
