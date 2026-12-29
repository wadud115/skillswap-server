
const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;

const client = new MongoClient(process.env.MONGODB_URI);

let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db("skillswap_db");




    const reviewsCollection = db.collection("reviews");
    const paymentsCollection = db.collection("payments");
    const proposalsCollection = db.collection("proposals");
    const tasksCollection = db.collection("tasks");
    const usersCollection = db.collection("users");

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB Connection Failed:", error);
    process.exit(1);
  }
}

app.get("/", (req, res) => {
  res.send("SkillSwap Server is Running");
});

app.get("/api/health", (req, res) => {
  res.send({
    success: true,
    message: "Server is running",
    database: db ? "Connected" : "Disconnected",
  });
});

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
