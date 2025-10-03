import { a as createComponent, m as maybeRenderHead, d as renderComponent, b as addAttribute, r as renderTemplate, c as createAstro } from '../../chunks/astro/server_l--_kwjV.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$Layout } from '../../chunks/Layout_DVOJsD4B.mjs';
import { I as Icons, c as cn } from '../../chunks/utils_DaggAlJ0.mjs';
import { b as buttonVariants } from '../../chunks/Button_CSP9_C8n.mjs';
export { renderers } from '../../renderers.mjs';

const $$RegisterForm = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8"> <div class="sm:mx-auto sm:w-full sm:max-w-md"> ${renderComponent($$result, "Icons.Logo", Icons.Logo, { "className": "mx-auto h-10 w-auto" })} <h2 class="mt-6 text-center text-2xl font-bold leading-9 tracking-tight">Sign up for an account</h2> </div> <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]"> <div class="px-6 py-12 shadow sm:rounded-lg sm:px-12"> <form class="space-y-6" action="/api/auth/register" method="POST"> <div> <label for="email" class="block text-sm font-medium leading-6">Email address</label> <div class="mt-2"> <input id="email" name="email" type="email" autocomplete="email" placeholder="johndoe@gmail.com" class="block bg-background w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"> </div> </div> <div> <label for="password" class="block text-sm font-medium leading-6">Password</label> <div class="mt-2"> <input id="password" name="password" type="password" placeholder="••••••••" autocomplete="current-password" class="block bg-background w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-border placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"> </div> </div> <div class="flex items-center justify-between"> <div class="flex items-center"> <input id="remember-me" name="remember-me" type="checkbox" class="h-4 w-4 rounded border-border text-primary focus:ring-primary"> <label for="remember-me" class="ml-3 block text-sm leading-6">Remember me</label> </div> <div class="text-sm leading-6"> <a href="#" class="font-semibold text-primary hover:text-primary/90">Forgot password?</a> </div> </div> <div> <button type="submit"${addAttribute(cn(buttonVariants({ variant: "default" }), "w-full"), "class")}>Sign up</button> </div> </form> <div> <div class="relative mt-10"> <div class="absolute inset-0 flex items-center" aria-hidden="true"> <div class="w-full border-t border-border"></div> </div> <div class="relative flex justify-center text-sm font-medium leading-6"> <span class="bg-background px-6">Or continue with</span> </div> </div> <div class="mt-6 grid grid-cols-2 gap-4"> <button value="github" name="provider" type="submit" formaction="/api/auth/login"${addAttribute(cn(buttonVariants({ variant: "secondary" }), "w-full flex justify-center"), "class")}> ${renderComponent($$result, "Icons.Google", Icons.Google, { "className": "fill-foreground h-5 w-5" })} </button> <form action="/api/auth/register" method="get"> <button value="github" name="provider" type="submit" formaction="/api/auth/login"${addAttribute(cn(buttonVariants({ variant: "secondary" }), "w-full flex justify-center"), "class")}> ${renderComponent($$result, "Icons.GitHub", Icons.GitHub, { "className": "h-5 w-5 text-foreground" })} </button> </form> </div> </div> <p class="mt-10 text-center text-sm text-muted-foreground">
Already a member?
<a href="/login" class="font-semibold leading-6 text-primary hover:text-primary/90">Sign in here!</a> </p> </div> </div> </div>`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/components/RegisterForm.astro", void 0);

const $$Astro = createAstro("http://localhost:4321");
const $$Register = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Register;
  const { cookies, redirect } = Astro2;
  const accessToken = cookies.get("sb-access-token");
  const refreshToken = cookies.get("sb-refresh-token");
  if (accessToken && refreshToken) {
    return redirect("/dashboard");
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Register" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "RegisterForm", $$RegisterForm, {})} ` })}`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/auth/register.astro", void 0);

const $$file = "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/auth/register.astro";
const $$url = "/auth/register";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Register,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
