// app/dashboard/teams/sales-managers/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

// Dummy data
const salesManagers = [
  {
    id: "sm001",
    name: "Gift Mwale",
    code: "SM-045",
    phone: "0998123456",
    email: "gift@centralpoultry.mw",
    vehicle: "Toyota Hilux - BL 2345",
    active: true,
    depotCount: 3,
    createdAt: "2024-04-12",
  },
  {
    id: "sm002",
    name: "Chisomo Banda",
    code: "SM-089",
    phone: "0888765432",
    email: "chisomo@centralpoultry.mw",
    vehicle: "Isuzu D-Max - LL 5678",
    active: true,
    depotCount: 2,
    createdAt: "2024-06-05",
  },
  {
    id: "sm003",
    name: "Thoko Nkhoma",
    code: "SM-112",
    phone: "0998456789",
    email: "",
    vehicle: "Nissan Navara - MZ 9012",
    active: false,
    depotCount: 1,
    createdAt: "2024-08-19",
  },
];

export default function SalesManagersPage() {
  const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "code", header: "Code" },
    { accessorKey: "phone", header: "Phone" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "vehicle", header: "Vehicle" },
    {
      accessorKey: "depotCount",
      header: "Depots Assigned",
    },
    {
      accessorKey: "active",
      header: "Status",
      cell: ({ row }: any) => (
        <span className={`px-2 py-1 rounded-full text-xs ${row.original.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {row.original.active ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/teams/sales-managers/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/teams/sales-managers/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Sales Managers</h1>
          <p className="text-muted-foreground">Manage field sales supervisors</p>
        </div>
        <Link href="/dashboard/teams/sales-managers/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Sales Manager
          </Button>
        </Link>
      </div>

      <DataTable columns={columns} data={salesManagers} searchPlaceholder="Search sales managers..." />
    </div>
  );
}