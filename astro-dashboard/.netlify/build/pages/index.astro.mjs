import { c as createAstro, a as createComponent, d as renderComponent, r as renderTemplate } from '../chunks/astro/server_l--_kwjV.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$Layout } from '../chunks/Layout_DVOJsD4B.mjs';
import { $ as $$Presentation } from '../chunks/Presentation_BAr9IdhU.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro("http://localhost:4321");
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  return renderTemplate`<!-- <ThemeLayoutProvider client:load> -->${renderComponent($$result, "Layout", $$Layout, { "title": "Welcome to Astro." }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Presentation", $$Presentation, {})} ` })} <!-- </ThemeLayoutProvider> --> <!-- <ThemeProvider theme={appTheme}>
  <CssBaseline enableColorScheme />

  <Layout title="Welcome to Astro.">
    <Presentation />
  </Layout>
</ThemeProvider> -->`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/index.astro", void 0);

const $$file = "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
