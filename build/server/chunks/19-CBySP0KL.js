const API = "http://127.0.0.1:8000";
const actions = {
  default: async ({ request, fetch }) => {
    const data = await request.formData();
    const values = {
      name: (data.get("name") ?? "").toString().trim(),
      email: (data.get("email") ?? "").toString().trim(),
      phone: (data.get("phone") ?? "").toString().trim(),
      subject: (data.get("subject") ?? "").toString().trim(),
      message: (data.get("message") ?? "").toString().trim(),
      company: (data.get("company") ?? "").toString().trim()
      // honeypot
    };
    if (values.company) {
      return { success: true };
    }
    const errors = {};
    if (!values.name) errors.name = "Ingresa tu nombre";
    if (!values.email) errors.email = "Ingresa tu correo";
    if (!values.message) errors.message = "Ingresa tu mensaje";
    if (Object.keys(errors).length) {
      return { success: false, errors, values };
    }
    try {
      const res = await fetch(`${API}/api/shop/site/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          subject: values.subject,
          message: values.message
        })
      });
      if (!res.ok) {
        return {
          success: false,
          server: "Hubo un problema al enviar tu mensaje. Inténtalo de nuevo.",
          values
        };
      }
      return { success: true };
    } catch (e) {
      return {
        success: false,
        server: "No se pudo contactar con el servidor.",
        values
      };
    }
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions
});

const index = 19;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-B2PJM6Ug.js')).default;
const universal = {
  "ssr": false
};
const universal_id = "src/routes/contacto/+page.ts";
const server_id = "src/routes/contacto/+page.server.ts";
const imports = ["_app/immutable/nodes/19.CW3Qayby.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/B3zkFAmb.js","_app/immutable/chunks/CEBpE9FE.js","_app/immutable/chunks/CrW73xgk.js","_app/immutable/chunks/CI1DH21b.js","_app/immutable/chunks/BJ06YMDH.js","_app/immutable/chunks/BJ_WrDLR.js","_app/immutable/chunks/DhQfV7hu.js","_app/immutable/chunks/yDWhbSV8.js","_app/immutable/chunks/Cj0CflHo.js","_app/immutable/chunks/CdEA5IGF.js","_app/immutable/chunks/03THR6ZU.js","_app/immutable/chunks/DOTZd19n.js","_app/immutable/chunks/Boi7Wdt2.js","_app/immutable/chunks/Doi68pCf.js","_app/immutable/chunks/BBKILAXC.js","_app/immutable/chunks/CbgL0qQ4.js","_app/immutable/chunks/BimF9VTN.js","_app/immutable/chunks/BrZu7zdc.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets, universal, universal_id };
//# sourceMappingURL=19-CBySP0KL.js.map
