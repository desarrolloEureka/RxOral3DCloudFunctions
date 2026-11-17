// /* eslint-disable linebreak-style */
// const {fsService} = require("../firebaseService");
// const {mapPatientToHelisaClient} = require("./helisaMappers");
// const {signHelisaPayload} = require("./helisaSigner");
// const {helisaPost} = require("./helisaClient");

// const HELISA_BASE_URL = process.env.HELISA_BASE_URL;
// const HELISA_SECRET_HEX = process.env.HELISA_SECRET_HEX;

// // ✅ AJUSTA si tu endpoint real es otro:
// const HELISA_UPSERT_CLIENT_PATH = process.env.HELISA_UPSERT_CLIENT_PATH || "/api/client/upsert";

// const getEntityHelisaConfig = async (entityUid) => {
//   const snap = await fsService.collection("entities").doc(String(entityUid)).get();
//   if (!snap.exists) {
//     const err = new Error(`Entity not found: ${entityUid}`);
//     err.status = 404;
//     throw err;
//   }
//   return snap.data();
// };

// const writeSyncLog = async (log) => {
//   try {
//     await fsService.collection("helisa_sync_logs").add(log);
//   } catch (e) {
//     // no bloquea flujo por logging
//     console.error("Failed to write helisa log:", e);
//   }
// };

// const upsertClientToHelisa = async ({
//   entityUid,
//   patientUid,
//   orderId,
//   patient,
//   requestedByUid,
// }) => {
//   if (!HELISA_BASE_URL) throw new Error("HELISA_BASE_URL is missing");
//   if (!HELISA_SECRET_HEX) throw new Error("HELISA_SECRET_HEX is missing");

//   const entityData = await getEntityHelisaConfig(entityUid);

//   // Validación mínima de campos Helisa en entidad
//   const requiredEntityFields = ["helisaCompanyId", "helisaPortfolio", "helisaEconomicActivity", "helisaDocumentTypeTag"];
//   const missing = requiredEntityFields.filter((k) => entityData[k] === undefined || entityData[k] === null || entityData[k] === "");
//   if (missing.length) {
//     const err = new Error(`Entity is missing Helisa fields: ${missing.join(", ")}`);
//     err.status = 400;
//     throw err;
//   }

//   // 1) construir payload "json" (obj)
//   const helisaJsonObj = mapPatientToHelisaClient({
//     entityHelisaConfig: entityData,
//     patient,
//   });

//   // 2) firmar EXACTO como tu python
//   const {signature} = signHelisaPayload({
//     secretHex: HELISA_SECRET_HEX,
//     payloadObj: helisaJsonObj,
//   });

//   // 3) Helisa espera: id + json + sign
//   const requestBody = {
//     id: String(entityData.helisaCompanyId),
//     json: JSON.stringify(helisaJsonObj), //  importante
//     sign: signature,
//     };

//   const startedAt = new Date().toISOString();

//   try {
//     const response = await helisaPost({
//       baseUrl: HELISA_BASE_URL,
//       path: HELISA_UPSERT_CLIENT_PATH,
//       body: requestBody,
//     });

//     await writeSyncLog({
//       entityUid,
//       patientUid,
//       patientId: patient?.id || null,
//       orderId: orderId || null,
//       type: "UPSERT_CLIENT",
//       status: "SUCCESS",
//       request: requestBody,
//       response,
//       timestamp: new Date().toISOString(),
//       requestedByUid: requestedByUid || null,
//       startedAt,
//     });

//     return response;
//   } catch (error) {
//     await writeSyncLog({
//       entityUid,
//       patientUid,
//       patientId: patient?.id || null,
//       orderId: orderId || null,
//       type: "UPSERT_CLIENT",
//       status: "ERROR",
//       request: requestBody,
//       response: error?.details || {message: error?.message},
//       timestamp: new Date().toISOString(),
//       requestedByUid: requestedByUid || null,
//       startedAt,
//     });
//     throw error;
//   }
// };

// module.exports = {upsertClientToHelisa};