"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

const managerAssignments = [
  {
    id: "ma-001",
    salesManager: "Gift Mwale",
    managerCode: "SM-045",
    assignedTo: "Tawonga Moyo",
    assignedType: "Merchandiser",
    assignedCode: "MCH-023",
    startDate: "2025-01-15",
    endDate: null,
    status: "active",
    notes: "Supervision of Lilongwe shops",
  },
  {
    id: "ma-002",
    salesManager: "Chisomo Banda",
    managerCode: "SM-089",
    assignedTo: "Patience Kumwenda",
    assignedType: "Merchandiser",
    assignedCode: "MCH-056",
    startDate: "2025-03-01",
    endDate: "2025-12-31",
    status: "active",
    notes: "",
  },
];

export default function ManagerAssignmentsPage() {
  const columns = [
    { accessorKey: "salesManager", header: "Sales Manager" },
    { accessorKey: "managerCode", header: "Manager Code" },
    { accessorKey: "assignedTo", header: "Assigned To" },
    { accessorKey: "assignedType", header: "Type" },
    { accessorKey: "assignedCode", header: "Code" },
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
          <Link href={`/dashboard/assignments/manager-assignments/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/assignments/manager-assignments/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Manager Assignments</h1>
          <p className="text-muted-foreground">Sales managers supervising merchandisers / telesellers</p>
        </div>
        <Link href="/dashboard/assignments/manager-assignments/create">
          <Button><PlusCircle className="mr-2 h-4 w-4" /> New Assignment</Button>
        </Link>
      </div>

      <DataTable columns={columns} data={managerAssignments} searchPlaceholder="Search assignments..." />
    </div>
  );
}