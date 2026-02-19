// app/dashboard/locations/shops/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

// Dummy data
const shops = [
  {
    id: "shp001",
    name: "Mzuzu Fresh Market",
    code: "MZ-FM-045",
    route: "Mzuzu Central",
    district: "Mzuzu City",
    creditLimit: 450000,
    dailyPotential: 120,
    active: true,
    createdAt: "2024-05-18",
  },
  {
    id: "shp002",
    name: "Blantyre Butchery Ltd",
    code: "BT-BUT-112",
    route: "Blantyre Industrial",
    district: "Blantyre",
    creditLimit: 1200000,
    dailyPotential: 380,
    active: true,
    createdAt: "2024-03-05",
  },
  {
    id: "shp003",
    name: "Lilongwe Super Shop",
    code: "LW-SS-089",
    route: "Lilongwe North Urban",
    district: "Lilongwe",
    creditLimit: 850000,
    dailyPotential: 210,
    active: false,
    createdAt: "2024-08-14",
  },
  {
    id: "shp004",
    name: "Zomba Market Kiosk",
    code: "ZB-MK-021",
    route: "Zomba Market Loop",
    district: "Zomba",
    creditLimit: 180000,
    dailyPotential: 65,
    active: true,
    createdAt: "2024-09-01",
  },
];

export default function ShopsPage() {
  const columns = [
    { accessorKey: "name", header: "Shop Name" },
    { accessorKey: "code", header: "Code" },
    { accessorKey: "route", header: "Route" },
    { accessorKey: "district", header: "District" },
    {
      accessorKey: "creditLimit",
      header: "Credit Limit (MWK)",
      cell: ({ row }: any) => `MWK ${row.original.creditLimit.toLocaleString()}`,
    },
    {
      accessorKey: "dailyPotential",
      header: "Daily Potential (kg)",
      cell: ({ row }: any) => `${row.original.dailyPotential} kg`,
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
          <Link href={`/dashboard/locations/shops/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/locations/shops/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Shops</h1>
          <p className="text-muted-foreground">
            Manage retail outlets, supermarkets, butcheries and kiosks
          </p>
        </div>
        <Link href="/dashboard/locations/shops/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Shop
          </Button>
        </Link>
      </div>

      <DataTable columns={columns} data={shops} searchPlaceholder="Search shops..." />
    </div>
  );
}