// Mock Dental Clinic API - للتدريب فقط (البيانات في الذاكرة وبتتصفّر لما توقفي السيرفر)
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const ACCESS_SECRET = "access-secret-dev";
const REFRESH_SECRET = "refresh-secret-dev";
const ACCESS_EXPIRES_IN = "60s"; // قصير عمداً عشان تتدربي على الـ refresh
const REFRESH_EXPIRES_IN = "7d";

// ---------- Fake DB ----------
const users = [
  { id: 1, name: "Dr. Admin", email: "admin@clinic.com", password: "Admin123", role: "admin" },
  { id: 2, name: "Dr. Sara", email: "doctor@clinic.com", password: "Doctor123", role: "doctor" },
  { id: 3, name: "Mona", email: "reception@clinic.com", password: "Reception123", role: "receptionist" },
];
const validRefreshTokens = new Set();

let patients = Array.from({ length: 45 }, (_, i) => ({
  id: i + 1,
  name: ["Ahmed Ali", "Mona Hassan", "Omar Khaled", "Sara Adel", "Youssef Samir"][i % 5] + " " + (i + 1),
  age: 18 + ((i * 7) % 60),
  phone: "010" + String(10000000 + i * 137).slice(0, 8),
  email: i % 3 === 0 ? `patient${i + 1}@mail.com` : undefined,
  status: i % 4 === 0 ? "inactive" : "active",
}));
let appointments = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  patientId: (i % 45) + 1,
  date: `2026-12-${String(17 + (i % 10)).padStart(2, "0")}T${String(9 + (i % 8)).padStart(2, "0")}:00:00`,
  status: ["scheduled", "completed", "cancelled"][i % 3],
}));
let nextPatientId = 46;
let nextApptId = 13;

// ---------- Helpers ----------
const signAccess = (u) => jwt.sign({ sub: u.id, role: u.role, name: u.name }, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRES_IN });
const signRefresh = (u) => jwt.sign({ sub: u.id }, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES_IN });
const publicUser = ({ password, ...u }) => u;

// تأخير بسيط عشان تشوفي الـ loading state
app.use((req, res, next) => setTimeout(next, 400));

// 401 = مفيش token أو منتهي أو غلط (إنتي مين؟)
function authenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const [type, token] = header.split(" ");
  if (type !== "Bearer" || !token) return res.status(401).json({ message: "Missing or malformed Authorization header" });
  try {
    req.user = jwt.verify(token, ACCESS_SECRET);
    next();
  } catch (e) {
    const expired = e.name === "TokenExpiredError";
    return res.status(401).json({ message: expired ? "Access token expired" : "Invalid token", code: expired ? "TOKEN_EXPIRED" : "TOKEN_INVALID" });
  }
}
// 403 = معروفة بس مش مسموحلك (الصلاحيات)
const allow = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.status(403).json({ message: `Role '${req.user.role}' is not allowed to do this` });

// ---------- Auth ----------
app.post("/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: "email and password are required" });
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid email or password" });
  const refreshToken = signRefresh(user);
  validRefreshTokens.add(refreshToken);
  res.json({ accessToken: signAccess(user), refreshToken, user: publicUser(user) });
});

app.post("/auth/refresh", (req, res) => {
  const { refreshToken } = req.body || {};
  if (!refreshToken || !validRefreshTokens.has(refreshToken)) return res.status(401).json({ message: "Invalid refresh token" });
  try {
    const payload = jwt.verify(refreshToken, REFRESH_SECRET);
    const user = users.find((u) => u.id === payload.sub);
    validRefreshTokens.delete(refreshToken); // rotation: القديم يتلغي
    const newRefresh = signRefresh(user);
    validRefreshTokens.add(newRefresh);
    res.json({ accessToken: signAccess(user), refreshToken: newRefresh });
  } catch {
    validRefreshTokens.delete(refreshToken);
    res.status(401).json({ message: "Refresh token expired, please login again" });
  }
});

app.post("/auth/logout", (req, res) => {
  validRefreshTokens.delete((req.body || {}).refreshToken);
  res.status(204).end();
});

app.get("/auth/me", authenticate, (req, res) => {
  const user = users.find((u) => u.id === req.user.sub);
  res.json(publicUser(user));
});

// ---------- Validation ----------
function validatePatient(body, partial = false) {
  const errors = {};
  const need = (k, ok, msg) => { if ((!partial || k in body) && !ok) errors[k] = msg; };
  need("name", typeof body.name === "string" && body.name.trim().length >= 2, "name must be at least 2 characters");
  need("age", Number.isInteger(body.age) && body.age > 0 && body.age < 120, "age must be a number between 1 and 119");
  need("phone", typeof body.phone === "string" && /^01\d{9}$/.test(body.phone), "phone must be 11 digits starting with 01");
  if ("status" in body && !["active", "inactive"].includes(body.status)) errors.status = "status must be active or inactive";
  return errors;
}

// ---------- Patients ----------
app.get("/patients", authenticate, (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
  const search = (req.query.search || "").toLowerCase();
  const { status } = req.query;
  let list = patients.filter((p) =>
    (!search || p.name.toLowerCase().includes(search) || p.phone.includes(search)) && (!status || p.status === status));
  const total = list.length;
  list = list.slice((page - 1) * limit, page * limit);
  res.json({ data: list, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});

app.get("/patients/:id", authenticate, (req, res) => {
  const p = patients.find((x) => x.id === +req.params.id);
  p ? res.json(p) : res.status(404).json({ message: "Patient not found" });
});

app.post("/patients", authenticate, allow("admin", "doctor", "receptionist"), (req, res) => {
  const errors = validatePatient(req.body || {});
  if (Object.keys(errors).length) return res.status(422).json({ message: "Validation failed", errors });
  const p = { id: nextPatientId++, status: "active", ...req.body };
  patients.unshift(p);
  res.status(201).json(p);
});

app.put("/patients/:id", authenticate, allow("admin", "doctor", "receptionist"), (req, res) => {
  const i = patients.findIndex((x) => x.id === +req.params.id);
  if (i === -1) return res.status(404).json({ message: "Patient not found" });
  const errors = validatePatient(req.body || {});
  if (Object.keys(errors).length) return res.status(422).json({ message: "Validation failed", errors });
  patients[i] = { id: patients[i].id, status: "active", ...req.body }; // PUT بيستبدل الـ object كله
  res.json(patients[i]);
});

app.patch("/patients/:id", authenticate, allow("admin", "doctor", "receptionist"), (req, res) => {
  const i = patients.findIndex((x) => x.id === +req.params.id);
  if (i === -1) return res.status(404).json({ message: "Patient not found" });
  const errors = validatePatient(req.body || {}, true);
  if (Object.keys(errors).length) return res.status(422).json({ message: "Validation failed", errors });
  patients[i] = { ...patients[i], ...req.body, id: patients[i].id }; // PATCH بيعدل المبعوت بس
  res.json(patients[i]);
});

app.delete("/patients/:id", authenticate, allow("admin"), (req, res) => {
  const before = patients.length;
  patients = patients.filter((x) => x.id !== +req.params.id);
  before === patients.length ? res.status(404).json({ message: "Patient not found" }) : res.status(204).end();
});

// ---------- Appointments ----------
app.get("/appointments", authenticate, (req, res) => {
  let list = appointments;
  if (req.query.patientId) list = list.filter((a) => a.patientId === +req.query.patientId);
  if (req.query.status) list = list.filter((a) => a.status === req.query.status);
  res.json({ data: list, meta: { total: list.length } });
});
app.post("/appointments", authenticate, allow("admin", "doctor", "receptionist"), (req, res) => {
  const { patientId, date, status = "scheduled" } = req.body || {};
  const errors = {};
  if (!patients.some((p) => p.id === patientId)) errors.patientId = "patient does not exist";
  if (!date || isNaN(Date.parse(date))) errors.date = "date must be a valid ISO date";
  if (Object.keys(errors).length) return res.status(422).json({ message: "Validation failed", errors });
  const a = { id: nextApptId++, patientId, date, status };
  appointments.push(a);
  res.status(201).json(a);
});
app.patch("/appointments/:id", authenticate, allow("admin", "doctor", "receptionist"), (req, res) => {
  const a = appointments.find((x) => x.id === +req.params.id);
  if (!a) return res.status(404).json({ message: "Appointment not found" });
  Object.assign(a, req.body, { id: a.id });
  res.json(a);
});
app.delete("/appointments/:id", authenticate, allow("admin", "doctor"), (req, res) => {
  const before = appointments.length;
  appointments = appointments.filter((x) => x.id !== +req.params.id);
  before === appointments.length ? res.status(404).json({ message: "Appointment not found" }) : res.status(204).end();
});

app.use((req, res) => res.status(404).json({ message: `Route ${req.method} ${req.path} not found` }));

const PORT = 4000;
app.listen(PORT, () => console.log(`Mock Dental API running on http://localhost:${PORT}`));
