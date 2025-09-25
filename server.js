const express =require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const cors = require('cors')
const userRoutes = require('./routes/userRoutes');
const auditLogRoutes = require('./routes/Aditlogroute');
const bio = require('./routes/authRoutes');


dotenv.config();

const app = express();
app.use(express.json());
//changes
const allowedOrigins = [
  "http://localhost:3000", 
  "http://localhost:8080",
  "https://dims-eosin.vercel.app"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));



app.get("/", (req,res) => {
  res.send("hello");
});

app.use('/api/users', userRoutes);
app.use("/api/audit-logs", auditLogRoutes);
app.use("/api/auth", bio);



const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log("server running on port" + PORT ))

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error("❌ MongoDB connection error:", err));