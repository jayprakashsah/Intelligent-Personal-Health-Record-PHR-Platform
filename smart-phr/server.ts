import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("health.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT,
    blood_group TEXT,
    allergies TEXT,
    emergency_contact TEXT
  );

  CREATE TABLE IF NOT EXISTS records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    hospital_name TEXT,
    doctor_name TEXT,
    visit_date TEXT,
    diagnosis TEXT,
    summary TEXT,
    medicines TEXT,
    action_plan TEXT,
    audio_data TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/auth/register", (req, res) => {
    const { email, password, name } = req.body;
    try {
      const stmt = db.prepare("INSERT INTO users (email, password, name) VALUES (?, ?, ?)");
      const result = stmt.run(email, password, name);
      res.json({ id: result.lastInsertRowid, email, name });
    } catch (e) {
      res.status(400).json({ error: "User already exists" });
    }
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ? AND password = ?").get(email, password);
    if (user) {
      res.json(user);
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.get("/api/profile/:userId", (req, res) => {
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.params.userId);
    res.json(user);
  });

  app.put("/api/profile/:userId", (req, res) => {
    const { blood_group, allergies, emergency_contact } = req.body;
    db.prepare("UPDATE users SET blood_group = ?, allergies = ?, emergency_contact = ? WHERE id = ?")
      .run(blood_group, allergies, emergency_contact, req.params.userId);
    res.json({ success: true });
  });

  app.get("/api/records/:userId", (req, res) => {
    const records = db.prepare("SELECT * FROM records WHERE user_id = ? ORDER BY id DESC").all(req.params.userId);
    res.json(records);
  });

  app.post("/api/records", (req, res) => {
    const { user_id, hospital_name, doctor_name, visit_date, diagnosis, summary, medicines, action_plan, audio_data } = req.body;
    const stmt = db.prepare(`
      INSERT INTO records (user_id, hospital_name, doctor_name, visit_date, diagnosis, summary, medicines, action_plan, audio_data)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(user_id, hospital_name, doctor_name, visit_date, diagnosis, summary, JSON.stringify(medicines), action_plan, audio_data);
    res.json({ success: true });
  });

  app.post("/api/sos", (req, res) => {
    const { userId, lat, lng, hospital } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
    
    // Simulate SOS dispatch
    console.log(`SOS ALERT for User ${user?.name} at ${lat}, ${lng}. Nearest Hospital: ${hospital?.name}`);
    
    res.json({ 
      success: true, 
      message: "SOS Alert Dispatched",
      details: {
        user: user?.name,
        blood: user?.blood_group,
        contact: user?.emergency_contact,
        hospital: hospital?.name
      }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
