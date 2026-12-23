const path = require('path');
const express = require('express');
const { sendToSupport } = require('./support');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));

app.post('/contact', (req, res) => {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();
  const message = (req.body.message || '').trim();
  const website = (req.body.website || '').trim();
  const formLoadTime = Number.parseInt(req.body.form_load_time, 10);
  const elapsedMilliseconds =
    Number.isFinite(formLoadTime) ? Date.now() - formLoadTime : Number.POSITIVE_INFINITY;

  if (
    !Number.isFinite(formLoadTime) ||
    elapsedMilliseconds < 3000 ) {
    return res.status(400).json({ ok: true });
  }

  if (!name || !email || !message) {c
    return res.status(400).json({ ok: false, error: 'Please fill in your name, email and message.' });
  }

  if (website) {
    return res.json({ ok: true });
  }

  sendToSupport({ name, email, message });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
