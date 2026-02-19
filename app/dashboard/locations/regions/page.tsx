// app/dashboard/locations/regions/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

// Dummy data
const regions = [
  {
    id: "reg1",
    name: "Central Region",
    code: "CEN",
    population: 7500000,
    description: "Includes Lilongwe, Dedza, Ntcheu, Kasungu",
    createdAt: "2024-05-12",
  },
  {
    id: "reg2",
    name: "Northern Region",
    code: "NOR",
    population: 2800000,
    description: "Mzuzu, Karonga, Chitipa, Rumphi",
    createdAt: "2024-06-03",
  },
  {
    id: "reg3",
    name: "Southern Region",
    code: "SOU",
    population: 8200000,
    description: "Blantyre, Zomba, Mangochi, Mulanje",
    createdAt: "2024-04-19",
  },
];

export default function RegionsPage() {
  const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "code", header: "Code" },
    {
      accessorKey: "population",
      header: "Population",
      cell: ({ row }: any) => row.original.population.toLocaleString(),
    },
    { accessorKey: "description", header: "Description" },
    {
      accessorKey: "createdAt",
      header: "Created",
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/locations/regions/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/locations/regions/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Regions</h1>
          <p className="text-muted-foreground">Manage geographic regions and their metadata</p>
        </div>
        <Link href="/dashboard/locations/regions/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Region
          </Button>
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={regions}
        searchPlaceholder="Search regions..."
      />
    </div>
  );
}