// /* eslint-disable linebreak-style */
// const crypto = require("crypto");

// /**
//  * Firma como tu Python:
//  * - json minificado sin espacios
//  * - se convierte a hex (string utf8 a hex)
//  * - hmac sha256 con key bytes (hex)
//  * - update con bytes del messageHex (hex)
//  */
// const signHelisaPayload = ({secretHex, payloadObj}) => {
//   if (!secretHex) throw new Error("HELISA_SECRET_HEX is missing");
//   const key = Buffer.from(secretHex, "hex");

//   const jsonString = JSON.stringify(payloadObj); // ya viene minificado (sin espacios)
//   const messageHex = Buffer.from(jsonString, "utf8").toString("hex");
//   const signature = crypto
//     .createHmac("sha256", key)
//     .update(Buffer.from(messageHex, "hex"))
//     .digest("hex");

//   return {jsonString, signature};
// };

// module.exports = {signHelisaPayload};