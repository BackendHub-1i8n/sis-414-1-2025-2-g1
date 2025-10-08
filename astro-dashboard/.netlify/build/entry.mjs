import { renderers } from './renderers.mjs';
import { s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_CvSoi7hX.mjs';
import { manifest } from './manifest_CKSXWtE0.mjs';
import { createExports } from '@astrojs/netlify/ssr-function.js';

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/api/auth/callback.astro.mjs');
const _page2 = () => import('./pages/api/auth/login.astro.mjs');
const _page3 = () => import('./pages/api/auth/logout.astro.mjs');
const _page4 = () => import('./pages/api/auth/register.astro.mjs');
const _page5 = () => import('./pages/auth/login.astro.mjs');
const _page6 = () => import('./pages/auth/register.astro.mjs');
const _page7 = () => import('./pages/dashboard/calendar.astro.mjs');
const _page8 = () => import('./pages/dashboard/dashboard.astro.mjs');
const _page9 = () => import('./pages/dashboard/documents.astro.mjs');
const _page10 = () => import('./pages/dashboard/projects.astro.mjs');
const _page11 = () => import('./pages/dashboard/reports.astro.mjs');
const _page12 = () => import('./pages/dashboard/settings.astro.mjs');
const _page13 = () => import('./pages/dashboard/team/avengers.astro.mjs');
const _page14 = () => import('./pages/dashboard/team.astro.mjs');
const _page15 = () => import('./pages/presentation/presentation.astro.mjs');
const _page16 = () => import('./pages/index.astro.mjs');

const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/api/auth/callback.ts", _page1],
    ["src/pages/api/auth/login.ts", _page2],
    ["src/pages/api/auth/logout.ts", _page3],
    ["src/pages/api/auth/register.ts", _page4],
    ["src/pages/auth/login.astro", _page5],
    ["src/pages/auth/register.astro", _page6],
    ["src/pages/dashboard/calendar.astro", _page7],
    ["src/pages/dashboard/dashboard.astro", _page8],
    ["src/pages/dashboard/documents.astro", _page9],
    ["src/pages/dashboard/projects.astro", _page10],
    ["src/pages/dashboard/reports.astro", _page11],
    ["src/pages/dashboard/settings.astro", _page12],
    ["src/pages/dashboard/team/avengers.astro", _page13],
    ["src/pages/dashboard/team.astro", _page14],
    ["src/pages/presentation/Presentation.astro", _page15],
    ["src/pages/index.astro", _page16]
]);
const serverIslandMap = new Map();
const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "e0f68817-92dd-4449-8e12-0b3f3542c4b8"
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (_start in serverEntrypointModule) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { __astrojsSsrVirtualEntry as default, pageMap };
