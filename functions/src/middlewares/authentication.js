/* eslint-disable linebreak-style */
const {authService} = require("../services/firebaseService");

const authenticate = async (req, res, next) => {
  try {
    const header = req.get("Authorization") || "";
    const token = header.startsWith("Bearer ") ? header.split("Bearer ")[1] : null;

    if (!token) {
      const err = new Error("Unauthorized");
      err.status = 401;
      throw err;
    }

    const decodedIdToken = await authService.verifyIdToken(token);
    req.clientId = decodedIdToken.uid;
    return next();
  } catch (error) {
    error.status = 401;
    error.message = "Unauthorized";
    return next(error);
  }
};

module.exports.authenticate = authenticate;