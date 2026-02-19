// app/dashboard/assignments/depot-assignments/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

// Dummy data — current/active assignments
const depotAssignments = [
  {
    id: "da001",
    salesManager: "Gift Mwale",
    managerCode: "SM-045",
    depot: "Lilongwe Central Depot",
    depotCode: "LWD-CEN",
    routeCategory: "Urban + Peri-urban",
    startDate: "2025-01-01",
    endDate: null,
    status: "active",
    createdAt: "2025-01-01",
  },
  {
    id: "da002",
    salesManager: "Chisomo Banda",
    managerCode: "SM-089",
    depot: "Blantyre Main Depot",
    depotCode: "BTD-MAIN",
    routeCategory: "All",
    startDate: "2025-02-15",
    endDate: null,
    status: "active",
    createdAt: "2025-02-10",
  },
  {
    id: "da003",
    salesManager: "Gift Mwale",
    managerCode: "SM-045",
    depot: "Mzuzu Northern Depot",
    depotCode: "MZD-NOR",
    routeCategory: "Rural",
    startDate: "2024-11-01",
    endDate: "2025-04-30",
    status: "expired",
    createdAt: "2024-10-25",
  },
];

export default function DepotAssignmentsPage() {
  const columns = [
    { accessorKey: "salesManager", header: "Sales Manager" },
    { accessorKey: "managerCode", header: "Code" },
    { accessorKey: "depot", header: "Depot" },
    { accessorKey: "depotCode", header: "Depot Code" },
    { accessorKey: "routeCategory", header: "Route Category" },
    {
      accessorKey: "startDate",
      header: "Start Date",
    },
    {
      accessorKey: "endDate",
      header: "End Date",
      cell: ({ row }: any) => row.original.endDate || "— (ongoing)",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => {
        const status = row.original.status;
        const colors = {
          active: "bg-green-100 text-green-800",
          expired: "bg-gray-100 text-gray-800",
          upcoming: "bg-blue-100 text-blue-800",
        };
        return (
          <span className={`px-2 py-1 rounded-full text-xs ${colors[status] || "bg-gray-100 text-gray-800"}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/assignments/depot-assignments/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/assignments/depot-assignments/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Depot Assignments</h1>
          <p className="text-muted-foreground">
            Assign sales managers to depots and route categories
          </p>
        </div>
        <Link href="/dashboard/assignments/depot-assignments/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Assignment
          </Button>
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={depotAssignments}
        searchPlaceholder="Search depot assignments..."
      />
    </div>
  );
}