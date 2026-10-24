
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  baseHref: '/',
  criticalCssPlans: [[1,"/styles-RDL476TM.css",768,["*","*:before","*:after","a","img","button","input","select","code","app-root"],[["@media(prefers-reduced-motion:reduce){"]],[[10,"@counter-style abe-index{system:extends decimal;pad:3 \"0\"};"],[5,[1,2,3],"{margin:0;padding:0;box-sizing:border-box}",[0,0,0]],[5,"html","{-webkit-text-size-adjust:100%}",[0]],[37,"body","{font-family:var(--font-archivo, \"Archivo\"),\"Helvetica Neue\",Arial,sans-serif;font-size:.9375rem;line-height:1.55;color:#111;background:#fff;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}",[0],["var(--font-archivo, \"archivo\")","helvetica neue","arial","sans-serif"]],[5,4,"{color:inherit}",[3]],[5,5,"{max-width:100%}",[3]],[5,[6,7,8],"{font:inherit;color:inherit}",[3,3,3]],[37,9,"{font-family:ui-monospace,Menlo,Consolas,Courier New,monospace}",[3],["ui-monospace","menlo","consolas","courier new","monospace"]],[85,[1,2,3],"{transition:none!important;animation:none!important}",[0,0,0],0,["none"]],[5,10,"{display:block;min-height:100vh}",[3]]]]],
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "preload": [
      "chunk-DfZ7EelV.js",
      "chunk-C5pEQhMO.js",
      "chunk-CmP4atgB.js"
    ],
    "route": "/"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DpSPgpg7.js",
      "chunk-C5pEQhMO.js",
      "chunk-CmP4atgB.js",
      "chunk-D5XUjAt-.js"
    ],
    "route": "/products"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BhPL1TSx.js",
      "chunk-C5pEQhMO.js",
      "chunk-D5XUjAt-.js"
    ],
    "route": "/products/*"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-Cv5UebOj.js"
    ],
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 2723, hash: '2d149d750802d794', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 2414, hash: '9e341740ccee9a64', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 13828, hash: '8bf4fc196c46f057', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'products/index.html': {size: 20776, hash: '5d303c06d1516eb8', text: () => import('./assets-chunks/products_index_html.mjs').then(m => m.default)}
  },
};
