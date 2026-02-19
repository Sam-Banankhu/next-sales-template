// app/dashboard/teams/finance/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

const financeUsers = [
  {
    id: "fin001",
    name: "Dalitso Manda",
    code: "FIN-007",
    phone: "0998567890",
    email: "dalitso@centralpoultry.mw",
    active: true,
    createdAt: "2024-03-10",
  },
  {
    id: "fin002",
    name: "Memory Zulu",
    code: "FIN-014",
    phone: "0888678901",
    email: "memory@centralpoultry.mw",
    active: true,
    createdAt: "2024-07-25",
  },
];

export default function FinancePage() {
  const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "code", header: "Code" },
    { accessorKey: "phone", header: "Phone" },
    { accessorKey: "email", header: "Email" },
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
          <Link href={`/dashboard/teams/finance/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/teams/finance/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Finance Team</h1>
          <p className="text-muted-foreground">Manage credit, payments and accounting users</p>
        </div>
        <Link href="/dashboard/teams/finance/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Finance User
          </Button>
        </Link>
      </div>

      <DataTable columns={columns} data={financeUsers} searchPlaceholder="Search finance users..." />
    </div>
  );
}