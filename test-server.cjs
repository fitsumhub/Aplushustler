const express = require('express');
const app = express();

app.use((req, res, next) => {
  console.log(`Simple Server: ${req.method} ${req.url} (Length: ${req.headers['content-length']})`);
  next();
});

app.use(express.json({ limit: '100mb' }));

app.post('/api/test', (req, res) => {
  console.log('Received body of size:', JSON.stringify(req.body).length);
  res.json({ success: true });
});

app.listen(5001, () => {
  console.log('Simple Server running on port 5001');
});
