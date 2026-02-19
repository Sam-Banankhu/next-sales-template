// components/layout/sidebar.tsx
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  MapPin,
  Truck,
  ShoppingCart,
  CreditCard,
  Package,
  ClipboardList,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth"; // ← we'll create this hook next if needed

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["admin", "sales_manager", "finance", "merchandiser"],
  },
  {
    title: "Users",
    href: "/dashboard/users",
    icon: Users,
    roles: ["admin"],
  },
  {
    title: "Locations",
    href: "/dashboard/locations",
    icon: MapPin,
    roles: ["admin", "sales_manager"],
    children: [
      { title: "Regions", href: "/dashboard/locations/regions" },
      { title: "Districts", href: "/dashboard/locations/districts" },
      { title: "Depots", href: "/dashboard/locations/depots" },
      { title: "Routes", href: "/dashboard/locations/routes" },
         { title: "Trading Centres", href: "/dashboard/locations/trading-centres" },
      { title: "Shops", href: "/dashboard/locations/shops" },
    ],
  },
  {
    title: "Teams",
    href: "/dashboard/teams",
    icon: Users,
    roles: ["admin", "sales_manager"],
    children: [
      { title: "Sales Managers", href: "/dashboard/teams/sales-managers" },
      { title: "Merchandisers", href: "/dashboard/teams/merchandisers" },
      { title: "Finance Users", href: "/dashboard/teams/finance" },
    ],
  },
  {
    title: "Assignments",
    href: "/dashboard/assignments",
    icon: Truck,
    roles: ["admin", "sales_manager"],
    children: [
      { title: "Depot Assignments", href: "/dashboard/assignments/depot-assignments" },
        { title: "Shop Assignments", href: "/dashboard/assignments/shop-assignments" },
        { title: "Manager Assignments", href: "/dashboard/assignments/manager-assignments" },
    ],
  },
  {
    title: "Orders",
    href: "/dashboard/orders",
    icon: ShoppingCart,
    roles: ["admin", "sales_manager", "finance", "merchandiser"],
  },
  {
    title: "Credit Requests",
    href: "/dashboard/credits/requests",
    icon: CreditCard,
    roles: ["admin", "sales_manager", "finance"],
  },
  {
    title: "Products",
    href: "/dashboard/products",
    icon: Package,
    roles: ["admin", "finance"],
  },
  {
    title: "Visits & Surveys",
    href: "/dashboard/visits",
    icon: ClipboardList,
    roles: ["admin", "sales_manager", "merchandiser"],
  },
  {
    title: "Reports",
    href: "/dashboard/reports",
    icon: BarChart3,
    roles: ["admin", "sales_manager", "finance"],
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    roles: ["admin"],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth(); // Assume we have user from context / hook

  const userRole = user?.role || "merchandiser"; // fallback

  const filteredItems = navItems.filter(
    (item) => item.roles.includes(userRole) || item.roles.includes("admin")
  );

  return (
    <div className="hidden border-r bg-muted/40 md:block w-72">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px]">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <Truck className="h-6 w-6" />
            <span>Frozen Sales</span>
          </Link>
        </div>

        <div className="flex-1 overflow-auto py-2">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {filteredItems.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.title}
                </Link>

                {item.children && pathname.startsWith(item.href) && (
                  <div className="ml-6 mt-1 space-y-1 border-l border-muted pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors",
                          pathname === child.href
                            ? "bg-muted text-foreground font-medium"
                            : "text-muted-foreground hover:bg-muted/80"
                        )}
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t p-4">
          <Link
            href="/api/auth/logout" // or use client-side logout
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Link>
        </div>
      </div>
    </div>
  );
}