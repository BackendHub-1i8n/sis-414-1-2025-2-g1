import { c as createAstro, a as createComponent, m as maybeRenderHead, b as addAttribute, e as renderSlot, r as renderTemplate } from './astro/server_l--_kwjV.mjs';
import 'kleur/colors';
import 'html-escaper';
import 'clsx';
import { cva } from 'class-variance-authority';
import { c as cn } from './utils_DaggAlJ0.mjs';

const $$Astro = createAstro("http://localhost:4321");
const buttonVariants = cva(
  "rounded-md px-3 py-2 text-sm text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        default: "bg-primary hover:bg-primary/80 focus-visible:outline-primary",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:outline-secondary",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
      }
    }
  }
);
const $$Button = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Button;
  const { variant = "default" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<button type="button"${addAttribute(cn(buttonVariants({ variant })), "class")}> ${renderSlot($$result, $$slots["default"])} </button>`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/components/Button.astro", void 0);

export { $$Button as $, buttonVariants as b };
