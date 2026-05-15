const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

const messages = [
  { id: 1, content: '欢迎来到留言板。', createdAt: new Date().toISOString() },
];

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/hello', (req, res) => {
  res.json({ message: 'OK fine' });
});

app.get('/api/messages', (req, res) => {
  res.json({ messages });
});

app.post('/api/messages', (req, res) => {
  const content = typeof req.body.content === 'string' ? req.body.content.trim() : '';

  if (!content) {
    return res.status(400).json({ message: '留言内容不能为空。' });
  }

  const message = {
    id: Date.now(),
    content,
    createdAt: new Date().toISOString(),
  };

  messages.unshift(message);
  res.status(201).json({ message });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
