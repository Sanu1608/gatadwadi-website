const express = require("express");
const path = require("path");
const fs = require("fs").promises;

const app = express();
const PORT = process.env.PORT || 3000;

const dataDir = path.join(__dirname, "data");

async function ensureDataDir() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
  } catch (err) {
    console.error("Failed to create data directory:", err);
  }
}

async function appendToFile(fileName, entry) {
  const filePath = path.join(dataDir, fileName);

  try {
    let existing = [];
    try {
      const raw = await fs.readFile(filePath, "utf8");
      existing = JSON.parse(raw);
      if (!Array.isArray(existing)) {
        existing = [];
      }
    } catch (readErr) {
      // If file doesn't exist or invalid, start fresh
      existing = [];
    }

    existing.push(entry);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
  } catch (err) {
    console.error(`Failed to write to ${fileName}:`, err);
  }
}

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/payment", async (req, res) => {
  const { type, name, mobile, houseNumber, amount, year, paymentMode, transactionId, remarks } =
    req.body || {};

  if (!type || !["gharpatti", "panipatti"].includes(type)) {
    return res.status(400).json({ ok: false, message: "Invalid payment type." });
  }

  if (!name || !amount || !year) {
    return res.status(400).json({ ok: false, message: "Name, amount, and year are required." });
  }

  const entry = {
    type,
    name,
    mobile: mobile || "",
    houseNumber: houseNumber || "",
    amount,
    year,
    paymentMode: paymentMode || "",
    transactionId: transactionId || "",
    remarks: remarks || "",
    createdAt: new Date().toISOString()
  };

  await appendToFile(`${type}-payments.json`, entry);

  return res.json({
    ok: true,
    message: `${type === "gharpatti" ? "Gharpatti" : "Panipatti"} payment recorded successfully.`
  });
});

app.post("/api/complaint", async (req, res) => {
  const { name, mobile, subject, category, description } = req.body || {};

  if (!subject || !description) {
    return res
      .status(400)
      .json({ ok: false, message: "Subject and description are required for complaints." });
  }

  const entry = {
    name: name || "Anonymous",
    mobile: mobile || "",
    subject,
    category: category || "Other",
    description,
    createdAt: new Date().toISOString()
  };

  await appendToFile("complaints.json", entry);

  return res.json({ ok: true, message: "Complaint submitted successfully." });
});

app.listen(PORT, async () => {
  await ensureDataDir();
  console.log(`Gatadvadi village server is running on http://localhost:${PORT}`);
});

