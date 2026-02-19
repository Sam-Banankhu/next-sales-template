// app/dashboard/locations/routes/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

// Dummy data
const routes = [
  {
    id: "rte001",
    name: "Lilongwe North Urban",
    code: "LW-NU-01",
    depot: "Lilongwe Central",
    category: "Urban",
    active: true,
    shopCount: 42,
    distanceKm: 28.5,
    createdAt: "2024-07-15",
  },
  {
    id: "rte002",
    name: "Blantyre Industrial Zone",
    code: "BT-IND-03",
    depot: "Blantyre Main",
    category: "Industrial",
    active: true,
    shopCount: 31,
    distanceKm: 35.2,
    createdAt: "2024-08-02",
  },
  {
    id: "rte003",
    name: "Mzuzu Rural South",
    code: "MZ-RS-07",
    depot: "Mzuzu Northern",
    category: "Rural",
    active: false,
    shopCount: 19,
    distanceKm: 47.8,
    createdAt: "2024-06-28",
  },
  {
    id: "rte004",
    name: "Zomba Market Loop",
    code: "ZB-ML-02",
    depot: "Zomba Depot",
    category: "Market",
    active: true,
    shopCount: 53,
    distanceKm: 18.9,
    createdAt: "2024-09-10",
  },
];

export default function RoutesPage() {
  const columns = [
    { accessorKey: "name", header: "Route Name" },
    { accessorKey: "code", header: "Code" },
    { accessorKey: "depot", header: "Depot" },
    { accessorKey: "category", header: "Category" },
    {
      accessorKey: "shopCount",
      header: "Shops",
      cell: ({ row }: any) => row.original.shopCount,
    },
    {
      accessorKey: "distanceKm",
      header: "Distance (km)",
      cell: ({ row }: any) => `${row.original.distanceKm} km`,
    },
    {
      accessorKey: "active",
      header: "Status",
      cell: ({ row }: any) => (
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            row.original.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {row.original.active ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/locations/routes/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/locations/routes/${row.original.id}/edit`}>
            <Button variant="ghost" size="sm">Edit</Button>
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Routes</h1>
          <p className="text-muted-foreground">
            Manage sales and delivery routes grouped by depot and category
          </p>
        </div>
        <Link href="/dashboard/locations/routes/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Route
          </Button>
        </Link>
      </div>

      <DataTable columns={columns} data={routes} searchPlaceholder="Search routes..." />
    </div>
  );
}