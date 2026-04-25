require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// ── ID tự tăng ───────────────────────────────────
let nextId = 1;

// ── Parse body ───────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── MIDDLEWARE 1: Logger ─────────────────────────
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.path}`);
  next();
});

// ── MIDDLEWARE 2: checkAge ───────────────────────
const checkAge = (req, res, next) => {
  const age = req.query.age ?? req.body?.age;
  if (!age || Number(age) < 18) {
    return res.status(400).json({ error: 'Bạn chưa đủ 18 tuổi' });
  }
  next();
};

// ── ROUTE GET /api/info ──────────────────────────
app.get('/api/info', checkAge, (req, res) => {
  const { name, age } = req.query;
  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Vui lòng nhập tên' });
  }
  res.json({
    name: name.trim(),
    age: Number(age),
    message: `Chào mừng ${name.trim()}!`,
  });
});

// ── ROUTE POST /api/register ─────────────────────
app.post('/api/register', (req, res) => {
  const { name, age, email } = req.body;
  if (!name || !age || !email) {
    return res.status(400).json({ error: 'Vui lòng điền đầy đủ' });
  }
  const user = {
    id: nextId++,
    name: name.trim(),
    age: Number(age),
    email: email.trim(),
  };
  res.status(201).json(user);
});

// ── STATIC FILES ─────────────────────────────────
app.use(express.static('public'));

// ── START ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  Server đang chạy tại http://localhost:${PORT}`);
});
