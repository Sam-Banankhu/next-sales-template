// app/dashboard/users/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

// Dummy data
const users = [
  { id: "1", name: "Samson Banankhu", role: "Admin", email: "samson@example.com", phone: "0999123456", active: true },
  { id: "2", name: "Mary Phiri", role: "Sales Manager", email: "mary@centralpoultry.mw", phone: "0888123456", active: true },
  { id: "3", name: "John Mwale", role: "Finance", email: "john@centralpoultry.mw", phone: "0998765432", active: false },
  { id: "4", name: "Grace Banda", role: "Merchandiser", email: "", phone: "0998112233", active: true },
];

export default async function UsersPage() {
  const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "role", header: "Role" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "phone", header: "Phone" },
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
          <Link href={`/dashboard/users/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/users/${row.original.id}/edit`}>
            <Button variant="ghost" size="sm">Edit</Button>
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Users</h1>
        <Link href="/dashboard/users/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add User
          </Button>
        </Link>
      </div>

      <DataTable columns={columns} data={users} />
    </div>
  );
}