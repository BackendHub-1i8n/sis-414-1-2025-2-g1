import { c as createAstro, a as createComponent, r as renderTemplate, e as renderSlot, f as renderHead, b as addAttribute } from './astro/server_l--_kwjV.mjs';
import 'kleur/colors';
import 'html-escaper';
import 'clsx';
/* empty css                            */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("http://localhost:4321");
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="UTF-8"><meta name="description" content="Astro description"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"', "><title>", '</title><script>\n      const saved = localStorage.getItem("theme");\n      const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;\n      const theme = saved ?? (prefersDark ? "dark" : "light");\n      document.documentElement.classList.remove("light", "dark");\n      document.documentElement.classList.add(theme);\n    <\/script>', "</head> <body> ", " </body></html>"])), addAttribute(Astro2.generator, "content"), title, renderHead(), renderSlot($$result, $$slots["default"]));
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
