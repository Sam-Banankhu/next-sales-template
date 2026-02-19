// app/dashboard/locations/depots/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

// Dummy data
const depots = [
  { id: "dep1", name: "Lilongwe Central Depot", code: "LWD-CEN", region: "Central", active: true, createdAt: "2024-02-10" },
  { id: "dep2", name: "Blantyre Main Depot", code: "BTD-MAIN", region: "Southern", active: true, createdAt: "2024-01-15" },
  { id: "dep3", name: "Mzuzu Northern Depot", code: "MZD-NOR", region: "Northern", active: false, createdAt: "2024-03-22" },
  { id: "dep4", name: "Zomba Depot", code: "ZBD", region: "Southern", active: true, createdAt: "2024-04-05" },
];

export default function DepotsPage() {
  const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "code", header: "Code" },
    { accessorKey: "region", header: "Region" },
    {
      accessorKey: "active",
      header: "Status",
      cell: ({ row }: any) => (
        <span className={`px-2 py-1 rounded-full text-xs ${row.original.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {row.original.active ? "Active" : "Inactive"}
        </span>
      ),
    },
    { accessorKey: "createdAt", header: "Created" },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/locations/depots/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/locations/depots/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Depots</h1>
          <p className="text-muted-foreground">Manage distribution centers and warehouses</p>
        </div>
        <Link href="/dashboard/locations/depots/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Depot
          </Button>
        </Link>
      </div>

      <DataTable columns={columns} data={depots} searchPlaceholder="Search depots..." />
    </div>
  );
}