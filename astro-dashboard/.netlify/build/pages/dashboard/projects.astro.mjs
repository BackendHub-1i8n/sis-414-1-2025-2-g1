import { c as createAstro, a as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../../chunks/astro/server_l--_kwjV.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$DashboardLayout } from '../../chunks/DashboardLayout_Dp6oxM38.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("http://localhost:4321");
const $$Projects = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Projects;
  const { cookies, redirect } = Astro2;
  const accessToken = cookies.get("sb-access-token");
  const refreshToken = cookies.get("sb-refresh-token");
  if (!accessToken && !refreshToken) {
    return redirect("/login");
  }
  return renderTemplate`${renderComponent($$result, "DashboardLayout", $$DashboardLayout, { "title": "Dashboard | Teams" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1 class="pt-5 lg:pl-72">Hello from the Dashboard projects page!</h1> ` })}`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/dashboard/projects.astro", void 0);

const $$file = "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/dashboard/projects.astro";
const $$url = "/dashboard/projects";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Projects,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
