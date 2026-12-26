// =====================================================
// i-MURID SK TOGOP TUARAN
// MODUL LAPORAN PELAWAT V2.0
// SAMBUNGAN CLOUDFLARE WORKER
// MOD UJIAN
// =====================================================

const PORTAL_API_URL =
  "https://imurid-api.g-17425900.workers.dev/api";

// PAPAR NOTIS UJIAN
document.addEventListener("DOMContentLoaded", function () {

  const notice = document.createElement("div");

  notice.style.cssText = `
    background:#ffdd78;
    color:#102A43;
    padding:12px;
    text-align:center;
    font-family:Arial,sans-serif;
    font-weight:bold;
    font-size:14px;
    line-height:1.5;
    position:relative;
    z-index:9999;
  `;

  notice.textContent =
    "MOD UJIAN • Gunakan nama UJIAN sahaja. " +
    "Pendaftaran direkodkan dalam database ujian.";

  document.body.prepend(notice);

});

// FUNGSI KOMUNIKASI API
async function portalRequest(name, args) {

  const allowedFunctions = [
    "registerPublicVisitor",
    "verifyPublicVisitorSession",
    "getPublicVisitorDailyReport",
    "getPublicVisitorMonthlyReport"
  ];

  if (!allowedFunctions.includes(name)) {
    throw new Error("Fungsi tidak dibenarkan.");
  }

  if (!Array.isArray(args)) {
    throw new Error("Parameter tidak sah.");
  }

  const controller = new AbortController();

  const timeout = setTimeout(function () {
    controller.abort();
  }, 60000);

  try {

    const response = await fetch(PORTAL_API_URL, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      signal: controller.signal,

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name: name,
        args: args
      })
    });

    if (!response.ok) {
      throw new Error("Sambungan API gagal.");
    }

    const result = await response.json();

    if (
      !result ||
      typeof result.success !== "boolean"
    ) {
      throw new Error("Respons API tidak sah.");
    }

    return result;

  } finally {

    clearTimeout(timeout);

  }
}
