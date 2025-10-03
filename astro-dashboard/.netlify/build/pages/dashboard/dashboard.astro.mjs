import { a as createComponent, m as maybeRenderHead, d as renderComponent, r as renderTemplate, c as createAstro } from '../../chunks/astro/server_l--_kwjV.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$DashboardLayout } from '../../chunks/DashboardLayout_Dp6oxM38.mjs';
import { jsxs, Fragment, jsx } from 'react/jsx-runtime';
import { Card, Title, DonutChart, Flex, Text, Bold, BarList, AreaChart } from '@tremor/react';
export { renderers } from '../../renderers.mjs';

const totalSalesByCountry = [
	{
		name: "United States",
		sales: 20000
	},
	{
		name: "United Kingdom",
		sales: 10000
	},
	{
		name: "Canada",
		sales: 7000
	},
	{
		name: "Australia",
		sales: 5000
	},
	{
		name: "Germany",
		sales: 4000
	},
	{
		name: "France",
		sales: 3000
	},
	{
		name: "Japan",
		sales: 2000
	}
];

const totalCustomers = [
	{
		name: "Canada",
		number: 56
	},
	{
		name: "United Kingdom",
		number: 24
	},
	{
		name: "Australia",
		number: 19
	},
	{
		name: "United States",
		number: 187
	}
];

const totalSalesByCategory = [
	{
		name: "Electronics",
		sales: 15000
	},
	{
		name: "Clothing",
		sales: 12000
	},
	{
		name: "Home & Garden",
		sales: 8000
	},
	{
		name: "Beauty & Health",
		sales: 5000
	},
	{
		name: "Sports & Outdoors",
		sales: 4000
	},
	{
		name: "Books",
		sales: 3000
	},
	{
		name: "Other",
		sales: 2000
	}
];

const valueFormatter$1 = (number) => `$ ${new Intl.NumberFormat("us").format(number).toString()}`;
const numberFormatter = (number) => new Intl.NumberFormat("us").format(number).toString();
function PieChart() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(Card, { className: "w-full md:min-w-[300px] px-10", children: [
      /* @__PURE__ */ jsx(Title, { children: "Total sales" }),
      /* @__PURE__ */ jsx(
        DonutChart,
        {
          className: "mt-6",
          data: totalSalesByCountry,
          category: "sales",
          index: "name",
          valueFormatter: valueFormatter$1,
          colors: ["slate", "violet", "indigo", "rose", "cyan", "amber", "green"]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "w-full md:min-w-[300px]", children: [
      /* @__PURE__ */ jsx(Title, { children: "Total customers by country" }),
      /* @__PURE__ */ jsx(
        DonutChart,
        {
          className: "mt-6",
          data: totalCustomers,
          category: "number",
          index: "name",
          valueFormatter: numberFormatter,
          colors: ["slate", "violet", "indigo", "rose", "cyan", "amber"]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "w-full md:min-w-[300px]", children: [
      /* @__PURE__ */ jsx(Title, { children: "Sales categories" }),
      /* @__PURE__ */ jsx(
        DonutChart,
        {
          className: "mt-6",
          data: totalSalesByCategory,
          category: "sales",
          index: "name",
          valueFormatter: valueFormatter$1,
          colors: ["slate", "violet", "indigo", "rose", "cyan", "amber", "green"]
        }
      )
    ] })
  ] });
}

const data = [
  {
    name: "Twitter",
    value: 456,
    href: "https://twitter.com",
    icon: function TwitterIcon() {
      return /* @__PURE__ */ jsxs(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          className: "mr-2.5 fill-blue-500",
          viewBox: "0 0 24 24",
          width: "20",
          height: "20",
          children: [
            /* @__PURE__ */ jsx("path", { fill: "none", d: "M0 0h24v24H0z" }),
            /* @__PURE__ */ jsx("path", { d: "M22.162 5.656a8.384 8.384 0 0 1-2.402.658A4.196 4.196 0 0 0 21.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 0 0-7.126 3.814 11.874 11.874 0 0 1-8.62-4.37 4.168 4.168 0 0 0-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 0 1-1.894-.523v.052a4.185 4.185 0 0 0 3.355 4.101 4.21 4.21 0 0 1-1.89.072A4.185 4.185 0 0 0 7.97 16.65a8.394 8.394 0 0 1-6.191 1.732 11.83 11.83 0 0 0 6.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 0 0 2.087-2.165z" })
          ]
        }
      );
    }
  },
  {
    name: "Google",
    value: 351,
    href: "https://google.com",
    icon: function GoogleIcon() {
      return /* @__PURE__ */ jsxs(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          className: "mr-2.5 fill-foreground",
          viewBox: "0 0 24 24",
          width: "20",
          height: "20",
          children: [
            /* @__PURE__ */ jsx("path", { fill: "none", d: "M0 0h24v24H0z" }),
            /* @__PURE__ */ jsx("path", { d: "M3.064 7.51A9.996 9.996 0 0 1 12 2c2.695 0 4.959.99 6.69 2.605l-2.867 2.868C14.786 6.482 13.468 5.977 12 5.977c-2.605 0-4.81 1.76-5.595 4.123-.2.6-.314 1.24-.314 1.9 0 .66.114 1.3.314 1.9.786 2.364 2.99 4.123 5.595 4.123 1.345 0 2.49-.355 3.386-.955a4.6 4.6 0 0 0 1.996-3.018H12v-3.868h9.418c.118.654.182 1.336.182 2.045 0 3.046-1.09 5.61-2.982 7.35C16.964 21.105 14.7 22 12 22A9.996 9.996 0 0 1 2 12c0-1.614.386-3.14 1.064-4.49z" })
          ]
        }
      );
    }
  },
  {
    name: "GitHub",
    value: 271,
    href: "https://github.com/alexwhitmore",
    icon: function GitHubIcon() {
      return /* @__PURE__ */ jsxs(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          className: "mr-2.5 fill-foreground",
          viewBox: "0 0 24 24",
          width: "20",
          height: "20",
          children: [
            /* @__PURE__ */ jsx("path", { fill: "none", d: "M0 0h24v24H0z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" })
          ]
        }
      );
    }
  },
  {
    name: "Reddit",
    value: 191,
    href: "https://reddit.com",
    icon: function RedditIcon() {
      return /* @__PURE__ */ jsxs(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          className: "mr-2.5 fill-orange-500",
          viewBox: "0 0 24 24",
          width: "20",
          height: "20",
          children: [
            /* @__PURE__ */ jsx("path", { fill: "none", d: "M0 0h24v24H0z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm6.67-10a1.46 1.46 0 0 0-2.47-1 7.12 7.12 0 0 0-3.85-1.23L13 6.65l2.14.45a1 1 0 1 0 .13-.61L12.82 6a.31.31 0 0 0-.37.24l-.74 3.47a7.14 7.14 0 0 0-3.9 1.23 1.46 1.46 0 1 0-1.61 2.39 2.87 2.87 0 0 0 0 .44c0 2.24 2.61 4.06 5.83 4.06s5.83-1.82 5.83-4.06a2.87 2.87 0 0 0 0-.44 1.46 1.46 0 0 0 .81-1.33zm-10 1a1 1 0 1 1 2 0 1 1 0 0 1-2 0zm5.81 2.75a3.84 3.84 0 0 1-2.47.77 3.84 3.84 0 0 1-2.47-.77.27.27 0 0 1 .38-.38A3.27 3.27 0 0 0 12 16a3.28 3.28 0 0 0 2.09-.61.28.28 0 1 1 .39.4v-.04zm-.18-1.71a1 1 0 1 1 1-1 1 1 0 0 1-1.01 1.04l.01-.04z" })
          ]
        }
      );
    }
  },
  {
    name: "Youtube",
    value: 91,
    href: "https://www.youtube.com",
    icon: function YouTubeIcon() {
      return /* @__PURE__ */ jsxs(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          className: "mr-2.5 fill-red-500",
          viewBox: "0 0 24 24",
          width: "20",
          height: "20",
          children: [
            /* @__PURE__ */ jsx("path", { fill: "none", d: "M0 0h24v24H0z" }),
            /* @__PURE__ */ jsx("path", { d: "M21.543 6.498C22 8.28 22 12 22 12s0 3.72-.457 5.502c-.254.985-.997 1.76-1.938 2.022C17.896 20 12 20 12 20s-5.893 0-7.605-.476c-.945-.266-1.687-1.04-1.938-2.022C2 15.72 2 12 2 12s0-3.72.457-5.502c.254-.985.997-1.76 1.938-2.022C6.107 4 12 4 12 4s5.896 0 7.605.476c.945.266 1.687 1.04 1.938 2.022zM10 15.5l6-3.5-6-3.5v7z" })
          ]
        }
      );
    }
  }
];
function BarLists() {
  return /* @__PURE__ */ jsxs(Card, { className: "max-w-7xl", children: [
    /* @__PURE__ */ jsx(Title, { children: "Traffic sources" }),
    /* @__PURE__ */ jsxs(Flex, { className: "mt-4", children: [
      /* @__PURE__ */ jsx(Text, { children: /* @__PURE__ */ jsx(Bold, { children: "Source" }) }),
      /* @__PURE__ */ jsx(Text, { children: /* @__PURE__ */ jsx(Bold, { children: "Visits" }) })
    ] }),
    /* @__PURE__ */ jsx(BarList, { data, className: "mt-2" })
  ] });
}

const chartdata = [
  {
    date: "Jan 23",
    2023: 2890,
    "2022": 2338
  },
  {
    date: "Feb 23",
    2023: 2756,
    "2022": 2103
  },
  {
    date: "Mar 23",
    2023: 3323,
    "2022": 2194
  },
  {
    date: "Apr 23",
    2023: 3470,
    "2022": 2108
  },
  {
    date: "May 23",
    2023: 3475,
    "2022": 1812
  },
  {
    date: "Jun 23",
    2023: 3129,
    "2022": 1726
  }
];
const valueFormatter = function(number) {
  return "$ " + new Intl.NumberFormat("us").format(number).toString();
};
function AreaCharts() {
  return /* @__PURE__ */ jsxs(Card, { children: [
    /* @__PURE__ */ jsx(Title, { children: "6 month revenue comparison" }),
    /* @__PURE__ */ jsx(
      AreaChart,
      {
        className: "h-72 mt-4",
        data: chartdata,
        index: "date",
        categories: ["2023", "2022"],
        colors: ["green", "blue"],
        valueFormatter,
        yAxisWidth: 60
      }
    )
  ] });
}

const $$DashboardStats = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="mb-10"> <div class="md:flex-row flex overflow-x-scroll px-1 py-4 gap-5 flex-col"> ${renderComponent($$result, "PieChart", PieChart, { "client:load": true, "client:component-hydration": "load", "client:component-path": "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/components/PieChart", "client:component-export": "PieChart" })} </div> <div class="grid md:grid-cols-2 gap-5 pt-[4px] px-1"> ${renderComponent($$result, "BarLists", BarLists, {})} ${renderComponent($$result, "AreaCharts", AreaCharts, { "client:load": true, "client:component-hydration": "load", "client:component-path": "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/components/AreaCharts", "client:component-export": "AreaCharts" })} </div> </section>`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/components/DashboardStats.astro", void 0);

const $$Astro = createAstro("http://localhost:4321");
const $$Dashboard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Dashboard;
  const { cookies, redirect } = Astro2;
  const accessToken = cookies.get("sb-access-token");
  const refreshToken = cookies.get("sb-refresh-token");
  if (!accessToken && !refreshToken) {
    return redirect("/login");
  }
  return renderTemplate`${renderComponent($$result, "DashboardLayout", $$DashboardLayout, { "title": "Dashboard | Teams" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="pt-5 lg:pl-72"> ${renderComponent($$result2, "DashboardStats", $$DashboardStats, {})} </div> ` })}`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/dashboard/dashboard.astro", void 0);

const $$file = "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/dashboard/dashboard.astro";
const $$url = "/dashboard/dashboard";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Dashboard,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
