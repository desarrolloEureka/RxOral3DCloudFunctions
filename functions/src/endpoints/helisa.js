// /* eslint-disable linebreak-style */
// const {Router} = require("express");
// const {authenticate} = require("../middlewares/authentication");
// const {upsertClientToHelisa} = require("../services/helisa/helisaSyncService");

// // eslint-disable-next-line new-cap
// const helisaRouter = Router();

// /**
//  * Body esperado:
//  * {
//  *   "entityUid": "nb1EMWXXJdeGZljFemom",
//  *   "patientUid": "VvBeoniWHmV4gDG3v8gm",
//  *   "orderId": "405",
//  *   "patient": { ... paciente firestore ... }
//  * }
//  */
// helisaRouter.post("/upsertClient", authenticate, async (req, res, next) => {
//   try {
//     const {entityUid, patientUid, orderId, patient} = req.body || {};

//     if (!entityUid) {
//       const err = new Error("entityUid is required");
//       err.status = 400;
//       throw err;
//     }
//     if (!patientUid) {
//       const err = new Error("patientUid is required");
//       err.status = 400;
//       throw err;
//     }
//     if (!patient || typeof patient !== "object") {
//       const err = new Error("patient object is required");
//       err.status = 400;
//       throw err;
//     }

//     const result = await upsertClientToHelisa({
//       entityUid,
//       patientUid,
//       orderId: orderId || null,
//       patient,
//       requestedByUid: req.clientId, // viene del middleware authenticate
//     });

//     return res.send({ok: true, result});
//   } catch (e) {
//     e.status = e.status || 500;
//     return next(e);
//   }
// });

// module.exports = {helisaRouter};