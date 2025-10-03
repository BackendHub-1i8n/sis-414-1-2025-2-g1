import { c as createAstro, a as createComponent, m as maybeRenderHead, d as renderComponent, b as addAttribute, r as renderTemplate, f as renderHead, e as renderSlot } from './astro/server_l--_kwjV.mjs';
import 'kleur/colors';
import 'html-escaper';
/* empty css                            */
import { I as Icons, c as cn } from './utils_DaggAlJ0.mjs';
import { jsxs, jsx, Fragment as Fragment$1 } from 'react/jsx-runtime';
import { Fragment, useState } from 'react';
import { Menu, Transition, Dialog } from '@headlessui/react';

const $$Astro$1 = createAstro("http://localhost:4321");
const $$DashboardStaticSidebar = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$DashboardStaticSidebar;
  const { navigation, teams } = Astro2.props;
  const path = Astro2.url.pathname;
  return renderTemplate`${maybeRenderHead()}<div class="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col"> <div class="flex flex-col px-6 pb-4 overflow-y-auto border border-r grow gap-y-5 bg-background"> <div class="flex items-center h-16 shrink-0"> ${renderComponent($$result, "Icons.Logo", Icons.Logo, { "className": "h-8 w-auto" })} </div> <nav class="flex flex-col flex-1"> <ul role="list" class="flex flex-col flex-1 gap-y-7"> <li> <ul role="list" class="-mx-2 space-y-1"> ${navigation.map((item) => renderTemplate`<li> <a${addAttribute(item.href, "href")}${addAttribute(cn(
    path === item.href ? "bg-secondary" : "hover:bg-secondary",
    "group flex gap-x-3 rounded-md p-2 text-sm leading-6 items-center"
  ), "class")}> ${renderComponent($$result, "item.icon", item.icon, { "className": cn(
    path === item.href ? "text-primary" : "text-muted-secondary group-hover:text-primary",
    "w-5 h-5"
  ), "aria-hidden": "true" })} ${item.name} </a> </li>`)} </ul> </li> <li> <div class="text-xs font-semibold leading-6 text-muted-foreground">
Your teams
</div> <ul role="list" class="mt-2 -mx-2 space-y-1"> ${teams.map((team) => renderTemplate`<li> <a${addAttribute(team.href, "href")}${addAttribute(cn(
    path === team.href ? "bg-secondary" : "hover:bg-secondary",
    "group flex gap-x-3 rounded-md p-2 text-sm leading-6"
  ), "class")}> <span${addAttribute(cn(
    path === team.href ? "bg-secondary text-primary border-primary" : "text-muted-foreground border-border group-hover:border-primary group-hover:text-primary",
    "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-[0.625rem] font-medium"
  ), "class")}> ${team.initial} </span> <span class="truncate">${team.name}</span> </a> </li>`)} </ul> </li> <li class="mt-auto"> <a href="/dashboard/settings"${addAttribute(cn(
    path === "/dashboard/settings" ? "bg-secondary" : "hover:bg-secondary",
    "group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6"
  ), "class")}> ${renderComponent($$result, "Icons.Settings", Icons.Settings, { "className": cn(
    path === "/dashboard/settings" ? "text-primary" : "text-muted-foreground",
    "h-6 w-6 shrink-0 group-hover:text-primary"
  ) })}
Settings
</a> </li> </ul> </nav> </div> </div>`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/components/DashboardStaticSidebar.astro", void 0);

const userNavigation = [
  { name: "Your profile", href: "#" },
  { name: "Sign out", href: "/api/auth/logout" }
];
function DashboardMenu() {
  return /* @__PURE__ */ jsxs(Menu, { as: "div", className: "relative", children: [
    /* @__PURE__ */ jsxs(Menu.Button, { className: "-m-1.5 flex items-center p-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Open user menu" }),
      /* @__PURE__ */ jsx("img", { src: "/avatar.jpeg", alt: "", className: "h-8 w-8 rounded-full bg-secondary" }),
      /* @__PURE__ */ jsxs("span", { className: "hidden lg:flex lg:items-center", children: [
        /* @__PURE__ */ jsx("span", { className: "ml-4 text-sm font-semibold leading-6", "aria-hidden": "true", children: "Alex Whitmore" }),
        /* @__PURE__ */ jsx(Icons.ChevronDown, { className: "ml-2 h-5 w-5 text-muted-foreground", "aria-hidden": "true" })
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      Transition,
      {
        as: Fragment,
        enter: "transition ease-out duration-100",
        enterFrom: "transform opacity-0 scale-95",
        enterTo: "transform opacity-100 scale-100",
        leave: "transition ease-in duration-75",
        leaveFrom: "transform opacity-100 scale-100",
        leaveTo: "transform opacity-0 scale-95",
        children: /* @__PURE__ */ jsx(Menu.Items, { className: "absolute right-0 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-background py-2 shadow-lg ring-1 ring-border focus:outline-none", children: userNavigation.map((item) => /* @__PURE__ */ jsx(Menu.Item, { children: ({ active }) => /* @__PURE__ */ jsx("a", { href: item.href, className: cn(active ? "bg-secondary" : "", "block px-3 py-1 text-sm leading-6"), children: item.name }) }, item.name)) })
      }
    )
  ] });
}

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Icons.Home },
  { name: "Team", href: "/dashboard/team", icon: Icons.Users },
  { name: "Projects", href: "/dashboard/projects", icon: Icons.Folder },
  { name: "Calendar", href: "/dashboard/calendar", icon: Icons.Calendar },
  { name: "Documents", href: "/dashboard/documents", icon: Icons.Document }
];
const teams = [
  { id: 1, name: "Avengers", href: "/dashboard/team/avengers", initial: "A", current: false }
  // { id: 2, name: 'Team 2', href: '#', initial: 'T', current: false },
  // { id: 3, name: 'Developer Hangout', href: '#', initial: 'W', current: false },
];

function DashboardFlyout({ sidebarOpen = false, setSidebarOpen, path }) {
  return /* @__PURE__ */ jsx(Transition.Root, { show: sidebarOpen, as: Fragment, children: /* @__PURE__ */ jsxs(Dialog, { as: "div", className: "relative z-50 lg:hidden", onClose: setSidebarOpen, children: [
    /* @__PURE__ */ jsx(
      Transition.Child,
      {
        as: Fragment,
        enter: "transition-opacity ease-linear duration-300",
        enterFrom: "opacity-0",
        enterTo: "opacity-100",
        leave: "transition-opacity ease-linear duration-300",
        leaveFrom: "opacity-100",
        leaveTo: "opacity-0",
        children: /* @__PURE__ */ jsx("div", { className: "fixed inset-0 bg-background/80" })
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "fixed inset-0 flex", children: /* @__PURE__ */ jsx(
      Transition.Child,
      {
        as: Fragment,
        enter: "transition ease-in-out duration-300 transform",
        enterFrom: "-translate-x-full",
        enterTo: "translate-x-0",
        leave: "transition ease-in-out duration-300 transform",
        leaveFrom: "translate-x-0",
        leaveTo: "-translate-x-full",
        children: /* @__PURE__ */ jsxs(Dialog.Panel, { className: "relative mr-16 flex w-full max-w-xs flex-1", children: [
          /* @__PURE__ */ jsx(
            Transition.Child,
            {
              as: Fragment,
              enter: "ease-in-out duration-300",
              enterFrom: "opacity-0",
              enterTo: "opacity-100",
              leave: "ease-in-out duration-300",
              leaveFrom: "opacity-100",
              leaveTo: "opacity-0",
              children: /* @__PURE__ */ jsx("div", { className: "absolute left-full top-0 flex w-16 justify-center pt-5", children: /* @__PURE__ */ jsxs("button", { type: "button", className: "-m-2.5 p-2.5", onClick: () => setSidebarOpen(false), children: [
                /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Close sidebar" }),
                /* @__PURE__ */ jsx(Icons.X, { className: "h-6 w-6", "aria-hidden": "true" })
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "flex grow flex-col gap-y-5 overflow-y-auto bg-background px-6 pb-4 border-r", children: [
            /* @__PURE__ */ jsx("div", { className: "flex h-16 shrink-0 items-center", children: /* @__PURE__ */ jsx(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                width: "30",
                height: "30",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "h-8 w-auto",
                children: /* @__PURE__ */ jsx("path", { d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z" })
              }
            ) }),
            /* @__PURE__ */ jsx("nav", { className: "flex flex-1 flex-col", children: /* @__PURE__ */ jsxs("ul", { role: "list", className: "flex flex-1 flex-col gap-y-7", children: [
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("ul", { role: "list", className: "-mx-2 space-y-1", children: navigation.map((item) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
                "a",
                {
                  href: item.href,
                  className: cn(
                    path === item.href ? "bg-secondary" : "hover:text-foreground hover:bg-secondary",
                    "group flex gap-x-3 rounded-md p-2 text-sm leading-6"
                  ),
                  children: [
                    /* @__PURE__ */ jsx(
                      item.icon,
                      {
                        className: cn(
                          path === item.href ? "text-primary" : "text-muted-foreground group-hover:text-primary",
                          "h-6 w-6 shrink-0"
                        ),
                        "aria-hidden": "true"
                      }
                    ),
                    item.name
                  ]
                }
              ) }, item.name)) }) }),
              /* @__PURE__ */ jsxs("li", { children: [
                /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold leading-6", children: "Your teams" }),
                /* @__PURE__ */ jsx("ul", { role: "list", className: "-mx-2 mt-2 space-y-1", children: teams.map((team) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
                  "a",
                  {
                    href: team.href,
                    className: cn(
                      team.current ? "bg-secondary text-primary" : "hover:bg-secondary",
                      "group flex gap-x-3 rounded-md p-2 text-sm leading-6"
                    ),
                    children: [
                      /* @__PURE__ */ jsx(
                        "span",
                        {
                          className: cn(
                            team.current ? "bg-gray-50 text-primary" : "text-muted-foreground border-border group-hover:border-primary",
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-[0.625rem] font-medium"
                          ),
                          children: team.initial
                        }
                      ),
                      /* @__PURE__ */ jsx("span", { className: "truncate", children: team.name })
                    ]
                  }
                ) }, team.name)) })
              ] }),
              /* @__PURE__ */ jsx("li", { className: "mt-auto", children: /* @__PURE__ */ jsxs(
                "a",
                {
                  href: "/dashboard/settings",
                  className: cn(
                    path === "/dashboard/settings" ? "bg-secondary" : "hover:bg-secondary",
                    "group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6"
                  ),
                  children: [
                    /* @__PURE__ */ jsx(
                      Icons.Settings,
                      {
                        className: cn(
                          path === "/dashboard/settings" ? "text-primary" : "text-muted-foreground",
                          "h-6 w-6 shrink-0 group-hover:text-primary"
                        )
                      }
                    ),
                    "Settings"
                  ]
                }
              ) })
            ] }) })
          ] })
        ] })
      }
    ) })
  ] }) });
}

function DashboardFlyoutMenu({ path }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx(DashboardFlyout, { path, sidebarOpen, setSidebarOpen }),
    /* @__PURE__ */ jsx("div", { className: "lg:pl-72", children: /* @__PURE__ */ jsx("div", { className: "sticky top-0 z-40 lg:mx-auto lg:max-w-7xl lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "flex h-16 items-center gap-x-4 border-b bg-background px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-0 lg:shadow-none", children: [
      /* @__PURE__ */ jsxs("button", { type: "button", className: "-m-2.5 p-2.5 lg:hidden", onClick: () => setSidebarOpen(true), children: [
        /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Open sidebar" }),
        /* @__PURE__ */ jsx(Icons.Menu, { className: "h-6 w-6", "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "h-6 w-px bg-border lg:hidden", "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-1 gap-x-4 self-stretch lg:gap-x-6", children: [
        /* @__PURE__ */ jsxs("form", { className: "relative flex flex-1", action: "#", method: "GET", children: [
          /* @__PURE__ */ jsx("label", { htmlFor: "search-field", className: "sr-only", children: "Search" }),
          /* @__PURE__ */ jsx(
            Icons.Search,
            {
              className: "pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-muted-foreground",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsx(
            "input",
            {
              id: "search-field",
              className: "block h-full w-full border-0 py-0 pl-8 pr-0 bg-background placeholder:text-muted-foreground focus:ring-0 sm:text-sm",
              placeholder: "Search",
              type: "search",
              name: "search"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-x-4 lg:gap-x-6", children: [
          /* @__PURE__ */ jsxs("button", { type: "button", className: "-m-2.5 p-2.5 text-muted-foreground hover:text-muted-foreground/90", children: [
            /* @__PURE__ */ jsx("span", { className: "sr-only", children: "View notifications" }),
            /* @__PURE__ */ jsx(Icons.Bell, { className: "h-6 w-6", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "hidden lg:block lg:h-6 lg:w-px lg:bg-border", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx(DashboardMenu, {})
        ] })
      ] })
    ] }) }) })
  ] });
}

const $$Astro = createAstro("http://localhost:4321");
const $$DashboardLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$DashboardLayout;
  const path = Astro2.url.pathname;
  const { title } = Astro2.props;
  return renderTemplate`<html lang="en"> <head><meta charset="UTF-8"><meta name="description" content="Astro description"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"${addAttribute(Astro2.generator, "content")}><title>${title}</title>${renderHead()}</head> <body class="dark"> ${renderComponent($$result, "DashboardStaticSidebar", $$DashboardStaticSidebar, { "navigation": navigation, "teams": teams })} ${renderComponent($$result, "DashboardFlyoutMenu", DashboardFlyoutMenu, { "client:load": true, "path": path, "client:component-hydration": "load", "client:component-path": "@/components/DashboardFlyoutMenu", "client:component-export": "DashboardFlyoutMenu" })} <div class="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8"> ${renderSlot($$result, $$slots["default"])} </div> <footer class="py-6 lg:pl-72 md:px-8 md:py-0"> <div class="container flex flex-col items-center justify-between gap-4 border-t md:h-24 md:flex-row"> <p class="text-sm leading-loose text-center text-balance text-muted-foreground md:text-left">
Built by <a href="https://twitter.com/theAlexWhitmore" class="font-medium underline underline-offset-4">theAlexWhitmore</a>. The source code is available on <a href="https://github.com/alexwhitmore/astro-dashboard" class="font-medium underline underline-offset-4">GitHub</a>.
</p> </div> </footer> </body></html>`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/layouts/DashboardLayout.astro", void 0);

export { $$DashboardLayout as $ };
