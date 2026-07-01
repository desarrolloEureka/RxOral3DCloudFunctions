/* eslint-disable linebreak-style */
const admin = require("firebase-admin");
require("dotenv").config();

// Evita inicializar dos veces en emulator / hot reload
if (!admin.apps.length) {
  const opts = {
    credential: admin.credential.applicationDefault(),
  };

  // ✅ RTDB solo si existe DATABASE_URL
  if (process.env.DATABASE_URL) {
    opts.databaseURL = process.env.DATABASE_URL;
  }

  admin.initializeApp(opts);
}

const authService = admin.auth();
const fsService = admin.firestore();

// RTDB opcional
const dbService = process.env.DATABASE_URL ? admin.database() : null;

module.exports = {
  dbService,
  authService,
  fsService,
};