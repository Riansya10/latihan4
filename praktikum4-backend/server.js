const express = require("express");
const app = express();
const PORT = 8001;

// Array of articles
const articles = [
  {
    id: 1,
    title: "Teknologi AI Terbaru",
    description: "AI kini semakin canggih dan bisa membantu banyak pekerjaan.",
    urlimage: "https://picsum.photos/200/300"
  },
  {
    id: 2,
    title: "Next.js 15 Resmi Rilis",
    description: "Next.js menghadirkan fitur baru untuk developer.",
    urlimage: "https://picsum.photos/200/301"
  }
];

// Endpoint
app.get("/api/test/getarticle", (req, res) => {
  res.json(articles);
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
