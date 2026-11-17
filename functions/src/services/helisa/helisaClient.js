// /* eslint-disable linebreak-style */
// const fetch = require("node-fetch");

// const helisaPost = async ({ baseUrl, path, body }) => {
//   const url = `${String(baseUrl).replace(/\/$/, "")}${
//     path.startsWith("/") ? path : `/${path}`
//   }`;

//   // Helisa: x-www-form-urlencoded
//   const params = new URLSearchParams();
//   Object.entries(body || {}).forEach(([k, v]) => {
//     // Helisa espera strings; json debe ir stringificado
//     if (k === "json" && typeof v !== "string") {
//       params.append(k, JSON.stringify(v));
//     } else if (v === undefined || v === null) {
//       params.append(k, "");
//     } else {
//       params.append(k, String(v));
//     }
//   });

//   const resp = await fetch(url, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded",
//     },
//     body: params.toString(),
//   });

//   const text = await resp.text();

//   // Helisa a veces devuelve texto plano o JSON
//   let data;
//   try {
//     data = JSON.parse(text);
//   } catch (e) {
//     data = { raw: text };
//   }

//   if (!resp.ok) {
//     const err = new Error(`Helisa request failed: ${resp.status}`);
//     err.status = resp.status;
//     err.details = data;
//     throw err;
//   }

//   return data;
// };

// module.exports = { helisaPost };