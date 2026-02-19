// app/dashboard/locations/trading-centres/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

// Dummy data
const tradingCentres = [
  {
    id: "tc001",
    name: "Lilongwe Old Town Market",
    code: "LLW-OTM",
    district: "Lilongwe",
    marketDay: "Monday",
    latitude: -13.9833,
    longitude: 33.7833,
    population: 45000,
    active: true,
    createdAt: "2024-06-10",
  },
  {
    id: "tc002",
    name: "Blantyre Limbe Market",
    code: "BLT-LMB",
    district: "Blantyre",
    marketDay: "Wednesday",
    latitude: -15.7861,
    longitude: 35.0058,
    population: 32000,
    active: true,
    createdAt: "2024-07-22",
  },
  {
    id: "tc003",
    name: "Mzuzu Main Market",
    code: "MZU-MNM",
    district: "Mzuzu",
    marketDay: "Friday",
    latitude: -11.465,
    longitude: 34.02,
    population: 28000,
    active: false,
    createdAt: "2024-05-14",
  },
  {
    id: "tc004",
    name: "Zomba Central Market",
    code: "ZOM-CEN",
    district: "Zomba",
    marketDay: "Saturday",
    latitude: -15.3833,
    longitude: 35.3333,
    population: 41000,
    active: true,
    createdAt: "2024-08-05",
  },
];

export default function TradingCentresPage() {
  const columns = [
    { accessorKey: "name", header: "Trading Centre" },
    { accessorKey: "code", header: "Code" },
    { accessorKey: "district", header: "District" },
    {
      accessorKey: "marketDay",
      header: "Market Day",
    },
    {
      accessorKey: "population",
      header: "Est. Population",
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
          <Link href={`/dashboard/locations/trading-centres/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/locations/trading-centres/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Trading Centres</h1>
          <p className="text-muted-foreground">
            Markets and trading hubs grouping nearby shops
          </p>
        </div>
        <Link href="/dashboard/locations/trading-centres/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Trading Centre
          </Button>
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={tradingCentres}
        searchPlaceholder="Search trading centres..."
      />
    </div>
  );
}