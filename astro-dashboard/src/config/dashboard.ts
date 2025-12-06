import { Icons } from "@/components/Icons";

export const navigation = [
  {
    name: "Principal",
    href: "/dashboard/dashboard",
    icon: Icons.Home,
    permissions: [],
  },
  {
    name: "Crear Producto",
    href: "/dashboard/crear-producto/producto",
    icon: Icons.Users,
    permissions: ["administrar-usuarios"],
  },
  {
    name: "Productos",
    href: "/dashboard/listar-productos/productos",
    icon: Icons.Folder,
    permissions: [],
  },
  {
    name: "Crear Categoria",
    href: "/dashboard/calendar",
    icon: Icons.Calendar,
    permissions: [],
  },
  {
    name: "Categorias",
    href: "/dashboard/documents",
    icon: Icons.Document,
    permissions: [],
  },
];

export const teams = [
  {
    id: 1,
    name: "Avengers",
    href: "/dashboard/team/avengers",
    initial: "A",
    current: false,
  },
  // { id: 2, name: 'Team 2', href: '#', initial: 'T', current: false },
  // { id: 3, name: 'Developer Hangout', href: '#', initial: 'W', current: false },
];
