const express = require("express");
const app = express();

app.use(express.json({ limit: "5mb" }));

app.post("/whatsapp/webhook", (req, res) => {
  console.log("Incoming WhatsApp payload:", JSON.stringify(req.body, null, 2));

  // Reply anything you need
  res.json({
    status: "ok",
    received: true,
    message: "Hello from Render!"
  });
});

// For health checks
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));
