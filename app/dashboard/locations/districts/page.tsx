// app/dashboard/locations/districts/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

// Dummy data
const districts = [
  {
    id: "dst001",
    name: "Lilongwe",
    code: "LLW",
    depot: "Lilongwe Central",
    region: "Central",
    areaSqKm: 2560,
    population: 3200000,
    active: true,
    createdAt: "2024-02-08",
  },
  {
    id: "dst002",
    name: "Blantyre",
    code: "BLT",
    depot: "Blantyre Main",
    region: "Southern",
    areaSqKm: 2286,
    population: 1100000,
    active: true,
    createdAt: "2024-01-20",
  },
  {
    id: "dst003",
    name: "Mzuzu",
    code: "MZU",
    depot: "Mzuzu Northern",
    region: "Northern",
    areaSqKm: 8287,
    population: 221000,
    active: false,
    createdAt: "2024-03-15",
  },
  {
    id: "dst004",
    name: "Zomba",
    code: "ZOM",
    depot: "Zomba Depot",
    region: "Southern",
    areaSqKm: 2579,
    population: 169000,
    active: true,
    createdAt: "2024-04-30",
  },
];

export default function DistrictsPage() {
  const columns = [
    { accessorKey: "name", header: "District Name" },
    { accessorKey: "code", header: "Code" },
    { accessorKey: "depot", header: "Depot" },
    { accessorKey: "region", header: "Region" },
    {
      accessorKey: "areaSqKm",
      header: "Area (km²)",
      cell: ({ row }: any) => row.original.areaSqKm.toLocaleString(),
    },
    {
      accessorKey: "population",
      header: "Population",
      cell: ({ row }: any) => row.original.population.toLocaleString(),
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
          <Link href={`/dashboard/locations/districts/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/locations/districts/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Districts</h1>
          <p className="text-muted-foreground">
            Administrative districts served by depots
          </p>
        </div>
        <Link href="/dashboard/locations/districts/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add District
          </Button>
        </Link>
      </div>

      <DataTable columns={columns} data={districts} searchPlaceholder="Search districts..." />
    </div>
  );
}