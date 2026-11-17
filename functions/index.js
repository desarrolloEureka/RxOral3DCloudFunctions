const functions = require("firebase-functions/v1"); 
const cors = require("cors");
const express = require("express");

// SOLO para LOCAL / emulator:
require("dotenv").config();

const { authRouter } = require("./src/endpoints/auth");
// const { helisaRouter } = require("./src/endpoints/helisa"); 
const { errorHandler } = require("./src/middlewares/errorHandler");

const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://odontoimagen-client.vercel.app",
  "https://odontoimagen-client-dev.vercel.app",
  "https://odontoimagen-backoffice.vercel.app",
  "https://odontoimagen-backoffice-dev.vercel.app",
];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) callback(null, true);
    else callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json());

app.use("/auth", authRouter);
// app.use("/helisa", helisaRouter); 
app.use(errorHandler);

module.exports = {
  api: functions.https.onRequest(app),
};