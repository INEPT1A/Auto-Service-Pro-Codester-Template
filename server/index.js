require("dotenv").config();
const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const bcrypt = require("bcryptjs");
const Database = require("better-sqlite3");
const path = require("path");

const app = express();
const db = new Database(path.join(__dirname, "autoservice.sqlite"));
db.pragma("journal_mode = WAL");
db.exec(`
CREATE TABLE IF NOT EXISTS users (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL,
 password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'client', created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS services (
 id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, description TEXT NOT NULL,
 price REAL NOT NULL DEFAULT 0, duration TEXT NOT NULL DEFAULT '60 min', active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS bookings (
 id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, customer_name TEXT NOT NULL, email TEXT NOT NULL,
 phone TEXT NOT NULL, vehicle TEXT NOT NULL, service TEXT NOT NULL, booking_date TEXT NOT NULL,
 booking_time TEXT NOT NULL, note TEXT DEFAULT '', status TEXT NOT NULL DEFAULT 'Pending',
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS reviews (
 id INTEGER PRIMARY KEY AUTOINCREMENT, customer TEXT NOT NULL, vehicle TEXT NOT NULL,
 rating INTEGER NOT NULL, message TEXT NOT NULL, approved INTEGER NOT NULL DEFAULT 0
);
`);
const count = db.prepare("SELECT COUNT(*) AS n FROM services").get().n;
if (!count) {
  const insert = db.prepare("INSERT INTO services(title,description,price,duration) VALUES(?,?,?,?)");
  [
    ["Diagnostics","Computer-assisted vehicle health check.",45,"45 min"],
    ["Engine service","Inspection and scheduled engine maintenance.",120,"2 hours"],
    ["Brake service","Brake system inspection and component service.",95,"90 min"],
    ["Suspension","Steering and suspension inspection.",85,"90 min"],
    ["Oil & filters","Engine oil and filter replacement.",65,"60 min"],
    ["Detailing","Interior and exterior care package.",110,"3 hours"]
  ].forEach(x => insert.run(...x));
}
const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";
if (!db.prepare("SELECT id FROM users WHERE email=?").get(adminEmail)) {
  db.prepare("INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)")
    .run("Template Administrator", adminEmail, bcrypt.hashSync(adminPassword, 12), "admin");
}
const seedReviews = db.prepare("SELECT COUNT(*) AS n FROM reviews").get().n;
if (!seedReviews) {
  const r = db.prepare("INSERT INTO reviews(customer,vehicle,rating,message,approved) VALUES(?,?,?,?,1)");
  r.run("Alex M. [SAMPLE]","Sport coupe",5,"Clear communication and a professional handover. [Editable sample review]");
  r.run("Jordan K. [SAMPLE]","Family SUV",5,"The team explained the work before starting. [Editable sample review]");
}

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({limit:"1mb"}));
app.use(session({
  secret: process.env.SESSION_SECRET || "development-only-change-this-secret",
  resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 1000*60*60*8 }
}));
app.use(express.static(path.join(__dirname, "..", "public")));

const safeUser = u => u && ({id:u.id,name:u.name,email:u.email,role:u.role});
const requireAuth = (req,res,next) => req.session.user ? next() : res.status(401).json({error:"Please sign in."});
const requireAdmin = (req,res,next) => req.session.user?.role === "admin" ? next() : res.status(403).json({error:"Administrator access required."});

app.get("/api/config",(req,res)=>res.json({businessName:process.env.BUSINESS_NAME || "YOUR GARAGE"}));
app.get("/api/me",(req,res)=>res.json({user:req.session.user || null}));
app.post("/api/register",(req,res)=>{
  const {name,email,password} = req.body || {};
  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email||"") || (password||"").length < 8)
    return res.status(400).json({error:"Enter a name, valid email and password (8+ characters)."});
  try {
    const info = db.prepare("INSERT INTO users(name,email,password_hash) VALUES(?,?,?)")
      .run(name.trim(),email.toLowerCase(),bcrypt.hashSync(password,12));
    const user = safeUser(db.prepare("SELECT * FROM users WHERE id=?").get(info.lastInsertRowid));
    req.session.user=user; res.json({user});
  } catch(e) { res.status(409).json({error:"An account with this email may already exist."}); }
});
app.post("/api/login",(req,res)=>{
  const {email,password}=req.body||{};
  const u=db.prepare("SELECT * FROM users WHERE email=?").get((email||"").toLowerCase());
  if(!u || !bcrypt.compareSync(password||"",u.password_hash)) return res.status(401).json({error:"Email or password is incorrect."});
  req.session.user=safeUser(u); res.json({user:req.session.user});
});
app.post("/api/logout",(req,res)=>req.session.destroy(()=>res.json({ok:true})));
app.get("/api/services",(req,res)=>res.json(db.prepare("SELECT * FROM services WHERE active=1 ORDER BY id").all()));
app.post("/api/bookings",(req,res)=>{
  const b=req.body||{};
  const required=["customer_name","email","phone","vehicle","service","booking_date","booking_time"];
  if(required.some(k=>!String(b[k]||"").trim())) return res.status(400).json({error:"Complete all required booking fields."});
  if(!/^\d{4}-\d{2}-\d{2}$/.test(b.booking_date) || !/^\d{2}:\d{2}$/.test(b.booking_time))
    return res.status(400).json({error:"Choose a valid date and time."});
  const info=db.prepare(`INSERT INTO bookings(user_id,customer_name,email,phone,vehicle,service,booking_date,booking_time,note)
    VALUES(?,?,?,?,?,?,?,?,?)`).run(req.session.user?.id||null,b.customer_name.trim(),b.email.trim(),b.phone.trim(),
    b.vehicle.trim(),b.service,b.booking_date,b.booking_time,(b.note||"").trim());
  res.status(201).json({id:info.lastInsertRowid,message:"Your request has been received. The workshop will confirm availability."});
});
app.get("/api/my-bookings",requireAuth,(req,res)=>res.json(db.prepare("SELECT * FROM bookings WHERE user_id=? ORDER BY booking_date DESC,booking_time DESC").all(req.session.user.id)));
app.get("/api/reviews",(req,res)=>res.json(db.prepare("SELECT customer,vehicle,rating,message FROM reviews WHERE approved=1 ORDER BY id DESC").all()));
app.post("/api/reviews",requireAuth,(req,res)=>{
  const {vehicle,rating,message}=req.body||{};
  if(!vehicle||!message||!Number.isInteger(rating)||rating<1||rating>5) return res.status(400).json({error:"Enter vehicle, rating and review."});
  db.prepare("INSERT INTO reviews(customer,vehicle,rating,message) VALUES(?,?,?,?)").run(req.session.user.name,vehicle,rating,message);
  res.status(201).json({message:"Review submitted for moderation."});
});
app.get("/api/admin/overview",requireAdmin,(req,res)=>res.json({
  bookings:db.prepare("SELECT * FROM bookings ORDER BY created_at DESC LIMIT 100").all(),
  services:db.prepare("SELECT * FROM services ORDER BY id").all(),
  reviews:db.prepare("SELECT * FROM reviews ORDER BY id DESC").all(),
  clients:db.prepare("SELECT id,name,email,created_at FROM users WHERE role='client' ORDER BY id DESC LIMIT 100").all()
}));
app.patch("/api/admin/bookings/:id",requireAdmin,(req,res)=>{
  const allowed=["Pending","Confirmed","In progress","Completed","Cancelled"];
  if(!allowed.includes(req.body.status)) return res.status(400).json({error:"Invalid status."});
  const info=db.prepare("UPDATE bookings SET status=? WHERE id=?").run(req.body.status,req.params.id);
  res.json({updated:info.changes});
});
app.post("/api/admin/services",requireAdmin,(req,res)=>{
  const {title,description,price,duration}=req.body||{};
  if(!title||!description||!Number.isFinite(Number(price))) return res.status(400).json({error:"Enter service title, description and numeric price."});
  const info=db.prepare("INSERT INTO services(title,description,price,duration) VALUES(?,?,?,?)").run(title,description,Number(price),duration||"60 min");
  res.status(201).json({id:info.lastInsertRowid});
});
app.patch("/api/admin/services/:id",requireAdmin,(req,res)=>{
  const {title,description,price,duration,active}=req.body||{};
  db.prepare("UPDATE services SET title=?,description=?,price=?,duration=?,active=? WHERE id=?")
    .run(title,description,Number(price),duration,active?1:0,req.params.id);
  res.json({ok:true});
});
app.patch("/api/admin/reviews/:id",requireAdmin,(req,res)=>{
  db.prepare("UPDATE reviews SET approved=? WHERE id=?").run(req.body.approved?1:0,req.params.id); res.json({ok:true});
});
app.get("*",(req,res)=>res.sendFile(path.join(__dirname,"..","public","index.html")));
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`Auto Service Pro running at http://localhost:${port}`));
