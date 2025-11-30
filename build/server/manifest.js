const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["images/32147-vector-1-240w (1).png","images/32171-vector-2-240w (1).png","images/32176-vector-3-240w.png","images/32187-vector-4-240w.png","images/banner-appel.jpg","images/Cocina.png","images/hero.webp","images/Hojalateria.png","images/logo-resina.jpg","images/LogoCocinas.png","images/QueHacemos.webp","images/recomendacion-bullon.jpg","images/recomendacion-camaras.jpg","images/recomendacion-canos.jpg","images/Tienda.png","robots.txt"]),
	mimeTypes: {".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp",".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.BYbbkSEd.js",app:"_app/immutable/entry/app.Bu1uscXH.js",imports:["_app/immutable/entry/start.BYbbkSEd.js","_app/immutable/chunks/4ta2nFiH.js","_app/immutable/chunks/CrW73xgk.js","_app/immutable/chunks/CEBpE9FE.js","_app/immutable/chunks/CI1DH21b.js","_app/immutable/chunks/BJ06YMDH.js","_app/immutable/chunks/CYgJF_JY.js","_app/immutable/chunks/Boi7Wdt2.js","_app/immutable/entry/app.Bu1uscXH.js","_app/immutable/chunks/CEBpE9FE.js","_app/immutable/chunks/CI1DH21b.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/CrW73xgk.js","_app/immutable/chunks/BJ06YMDH.js","_app/immutable/chunks/BJ_WrDLR.js","_app/immutable/chunks/CbgL0qQ4.js","_app/immutable/chunks/C1WotTb9.js","_app/immutable/chunks/DOTZd19n.js","_app/immutable/chunks/Boi7Wdt2.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./chunks/0-DrLJTxpL.js')),
			__memo(() => import('./chunks/1-RZmXsFJy.js')),
			__memo(() => import('./chunks/2-Bhj78jqH.js')),
			__memo(() => import('./chunks/3-Pn6H-i_L.js')),
			__memo(() => import('./chunks/4-BzCwtCJD.js')),
			__memo(() => import('./chunks/5-BqCUaJXi.js')),
			__memo(() => import('./chunks/6-BNO5WqaT.js')),
			__memo(() => import('./chunks/7-D8sN0ZZH.js')),
			__memo(() => import('./chunks/8-BDMTYuo7.js')),
			__memo(() => import('./chunks/9-DpbSXIQk.js')),
			__memo(() => import('./chunks/10-BmyTgHYj.js')),
			__memo(() => import('./chunks/11-FjHDtTFf.js')),
			__memo(() => import('./chunks/12-LRElEqXG.js')),
			__memo(() => import('./chunks/13-Di6H8qBE.js')),
			__memo(() => import('./chunks/14-BtbyiR1F.js')),
			__memo(() => import('./chunks/15-BPwPYTOm.js')),
			__memo(() => import('./chunks/16-DmSzUv6Y.js')),
			__memo(() => import('./chunks/17-xekrjgN8.js')),
			__memo(() => import('./chunks/18-DxdxI6Cs.js')),
			__memo(() => import('./chunks/19-CBySP0KL.js')),
			__memo(() => import('./chunks/20-BQ-zuNjw.js')),
			__memo(() => import('./chunks/21-Djxzi-aO.js')),
			__memo(() => import('./chunks/22-Dw5X_iA8.js')),
			__memo(() => import('./chunks/23-DhLHWwL0.js')),
			__memo(() => import('./chunks/24-DUFJn2CW.js')),
			__memo(() => import('./chunks/25-BAXMNJbU.js')),
			__memo(() => import('./chunks/26-DwXB5aBL.js')),
			__memo(() => import('./chunks/27-DxS4LB-D.js')),
			__memo(() => import('./chunks/28-BUr4fbrl.js')),
			__memo(() => import('./chunks/29-CdSHpVDN.js')),
			__memo(() => import('./chunks/30-BI_t1Fv9.js')),
			__memo(() => import('./chunks/31-BBWWNsXM.js')),
			__memo(() => import('./chunks/32-BmKEQEc_.js')),
			__memo(() => import('./chunks/33-Z6jgudg3.js')),
			__memo(() => import('./chunks/34-BuMe98Wt.js')),
			__memo(() => import('./chunks/35-CrsXXINl.js')),
			__memo(() => import('./chunks/36-DwE_6nro.js')),
			__memo(() => import('./chunks/37-CirZBxYc.js')),
			__memo(() => import('./chunks/38-DsUQB57J.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/admin",
				pattern: /^\/admin\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/admin/estadisticas",
				pattern: /^\/admin\/estadisticas\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/admin/gallery-media",
				pattern: /^\/admin\/gallery-media\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/admin/home-media",
				pattern: /^\/admin\/home-media\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/admin/noticias",
				pattern: /^\/admin\/noticias\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 8 },
				endpoint: null
			},
			{
				id: "/admin/orders",
				pattern: /^\/admin\/orders\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 9 },
				endpoint: null
			},
			{
				id: "/admin/products",
				pattern: /^\/admin\/products\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 10 },
				endpoint: null
			},
			{
				id: "/admin/reclamos",
				pattern: /^\/admin\/reclamos\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 11 },
				endpoint: null
			},
			{
				id: "/admin/users",
				pattern: /^\/admin\/users\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 12 },
				endpoint: null
			},
			{
				id: "/admin/[id]",
				pattern: /^\/admin\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 13 },
				endpoint: null
			},
			{
				id: "/checkout",
				pattern: /^\/checkout\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 14 },
				endpoint: null
			},
			{
				id: "/checkout/exito",
				pattern: /^\/checkout\/exito\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 15 },
				endpoint: null
			},
			{
				id: "/checkout/failure",
				pattern: /^\/checkout\/failure\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 16 },
				endpoint: null
			},
			{
				id: "/checkout/pending",
				pattern: /^\/checkout\/pending\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 17 },
				endpoint: null
			},
			{
				id: "/checkout/success",
				pattern: /^\/checkout\/success\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 18 },
				endpoint: null
			},
			{
				id: "/contacto",
				pattern: /^\/contacto\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 19 },
				endpoint: null
			},
			{
				id: "/galeria",
				pattern: /^\/galeria\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 20 },
				endpoint: null
			},
			{
				id: "/gracias",
				pattern: /^\/gracias\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 21 },
				endpoint: null
			},
			{
				id: "/hacemos",
				pattern: /^\/hacemos\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 22 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 23 },
				endpoint: null
			},
			{
				id: "/logout",
				pattern: /^\/logout\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 24 },
				endpoint: __memo(() => import('./chunks/_server.ts-DYNcV6bB.js'))
			},
			{
				id: "/mi-cuenta/cambiar-contraseña",
				pattern: /^\/mi-cuenta\/cambiar-contraseña\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 25 },
				endpoint: null
			},
			{
				id: "/mi-cuenta/pedidos",
				pattern: /^\/mi-cuenta\/pedidos\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 26 },
				endpoint: null
			},
			{
				id: "/mi-cuenta/perfil",
				pattern: /^\/mi-cuenta\/perfil\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 27 },
				endpoint: null
			},
			{
				id: "/mi-cuenta/reclamos",
				pattern: /^\/mi-cuenta\/reclamos\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 28 },
				endpoint: null
			},
			{
				id: "/noticias",
				pattern: /^\/noticias\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 29 },
				endpoint: null
			},
			{
				id: "/pago-exitoso",
				pattern: /^\/pago-exitoso\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 30 },
				endpoint: null
			},
			{
				id: "/pago-fallido",
				pattern: /^\/pago-fallido\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 31 },
				endpoint: null
			},
			{
				id: "/privacidad",
				pattern: /^\/privacidad\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 32 },
				endpoint: null
			},
			{
				id: "/productos",
				pattern: /^\/productos\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 33 },
				endpoint: null
			},
			{
				id: "/productos/[slug]",
				pattern: /^\/productos\/([^/]+?)\/?$/,
				params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 34 },
				endpoint: null
			},
			{
				id: "/recuperar-clave",
				pattern: /^\/recuperar-clave\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 35 },
				endpoint: null
			},
			{
				id: "/recuperar-clave/nueva",
				pattern: /^\/recuperar-clave\/nueva\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 36 },
				endpoint: null
			},
			{
				id: "/registro",
				pattern: /^\/registro\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 37 },
				endpoint: null
			},
			{
				id: "/webpay/final",
				pattern: /^\/webpay\/final\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 38 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

const prerendered = new Set([]);

const base = "";

export { base, manifest, prerendered };
//# sourceMappingURL=manifest.js.map
