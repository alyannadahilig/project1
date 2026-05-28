const express = require('express');
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "dist")));

let messages = [];

// About page
app.get('/about', (req, res) => {
  console.log("About page opened/refreshed");

  res.send(`
    <h1>About Page</h1>
    <p>This app lets you send messages.</p>
  `);
});

// GET messages (API)
app.get('/api/messages', (req, res) => {
  console.log("Messages fetched");
  res.json(messages);
});

// POST message (API)
app.post('/api/messages', (req, res) => {
  const text = req.body.text;

  if (!text) {
    return res.status(400).json({
      success: false,
      error: "Message text is required"
    });
  }

  messages.push(text);

  console.log("New message sent");

  res.json({
    success: true,
    messages
  });
});

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});