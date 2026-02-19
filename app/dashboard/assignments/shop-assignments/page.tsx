"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

const shopAssignments = [
  {
    id: "sa-001",
    merchandiser: "Tawonga Moyo",
    merchCode: "MCH-023",
    shop: "Mzuzu Fresh Market",
    shopCode: "MZ-FM-045",
    route: "Mzuzu Central",
    startDate: "2025-01-10",
    endDate: null,
    status: "active",
    notes: "Responsible for freezer maintenance",
  },
  {
    id: "sa-002",
    merchandiser: "Patience Kumwenda",
    merchCode: "MCH-056",
    shop: "Blantyre Butchery Ltd",
    shopCode: "BT-BUT-112",
    route: "Blantyre Industrial",
    startDate: "2025-03-01",
    endDate: "2025-08-31",
    status: "active",
    notes: "",
  },
];

export default function ShopAssignmentsPage() {
  const columns = [
    { accessorKey: "merchandiser", header: "Merchandiser" },
    { accessorKey: "merchCode", header: "Code" },
    { accessorKey: "shop", header: "Shop" },
    { accessorKey: "shopCode", header: "Shop Code" },
    { accessorKey: "route", header: "Route" },
    { accessorKey: "startDate", header: "Start" },
    {
      accessorKey: "endDate",
      header: "End",
      cell: ({ row }) => row.original.endDate || "— (ongoing)",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const s = row.original.status;
        const color = s === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800";
        return <span className={`px-2 py-1 rounded-full text-xs ${color}`}>{s}</span>;
      },
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/assignments/shop-assignments/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/assignments/shop-assignments/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Shop Assignments</h1>
          <p className="text-muted-foreground">Merchandiser assignments to shops</p>
        </div>
        <Link href="/dashboard/assignments/shop-assignments/create">
          <Button><PlusCircle className="mr-2 h-4 w-4" /> New Assignment</Button>
        </Link>
      </div>

      <DataTable columns={columns} data={shopAssignments} searchPlaceholder="Search shop assignments..." />
    </div>
  );
}