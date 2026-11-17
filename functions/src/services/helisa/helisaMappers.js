// /* eslint-disable linebreak-style */

// /**
//  * Ajusta acá los campos que realmente tengas en patient:
//  * - id (documento)
//  * - idType (tipo doc)
//  * - name / lastName
//  * - address (si existe)
//  * - phone / phone2
//  * - email
//  */
// const mapPatientToHelisaClient = ({
//   entityHelisaConfig,
//   patient,
// }) => {
//   const year = new Date().getFullYear();

//   const portfolio = Number(entityHelisaConfig.helisaPortfolio || 1);
//   const economicActivity = Number(entityHelisaConfig.helisaEconomicActivity || 10);
//   const documentTypeTag = String(entityHelisaConfig.helisaDocumentTypeTag || "C");

//   const id = String(patient.id || "").trim();
//   const fullName = `${String(patient.name || "").trim()}${patient.lastName ? ` ${String(patient.lastName).trim()}` : ""}`.trim();

//   // OJO: adapta si tu paciente guarda dirección en otro campo
//   const address = String(patient.address || patient.addressPatient || patient.addressHome || "").trim();

//   // teléfonos (Helisa pide cellphone / telephones)
//   const phone = String(patient.phone || "").trim();
//   const phone2 = String(patient.phone2 || "").trim();

//   const email = String(patient.email || "").trim();

//   return {
//     client: {
//       portfolio,
//       id,
//       documentType: {tag: documentTypeTag},
//       name: fullName || id,
//       address: address || "N/A",
//       cellphone: phone || "0",
//       telephones: phone2 || phone || "0",
//       email: email || `${id}@rxcountry.com`,
//       economicActivity,
//       year,
//     },
//   };
// };

// module.exports = {mapPatientToHelisaClient};