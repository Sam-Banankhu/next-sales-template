// app/dashboard/teams/merchandisers/page.tsx
"use client";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

const merchandisers = [
  {
    id: "mch001",
    name: "Tawonga Moyo",
    code: "MCH-023",
    phone: "0998234567",
    email: "tawonga@centralpoultry.mw",
    vehicle: "Suzuki Carry - LL 8901",
    active: true,
    shopCount: 68,
    createdAt: "2024-05-20",
  },
  {
    id: "mch002",
    name: "Patience Kumwenda",
    code: "MCH-056",
    phone: "0888345678",
    email: "",
    vehicle: "—",
    active: true,
    shopCount: 45,
    createdAt: "2024-07-08",
  },
  {
    id: "mch003",
    name: "Kelvin Hara",
    code: "MCH-089",
    phone: "0998456789",
    email: "kelvin@centralpoultry.mw",
    vehicle: "Toyota Probox - BT 3456",
    active: false,
    shopCount: 22,
    createdAt: "2024-09-14",
  },
];

export default function MerchandisersPage() {
  const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "code", header: "Code" },
    { accessorKey: "phone", header: "Phone" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "vehicle", header: "Vehicle" },
    {
      accessorKey: "shopCount",
      header: "Assigned Shops",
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
          <Link href={`/dashboard/teams/merchandisers/${row.original.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
          <Link href={`/dashboard/teams/merchandisers/${row.original.id}/edit`}>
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
          <h1 className="text-3xl font-bold tracking-tight">Merchandisers</h1>
          <p className="text-muted-foreground">Manage in-store merchandising team</p>
        </div>
        <Link href="/dashboard/teams/merchandisers/create">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Merchandiser
          </Button>
        </Link>
      </div>

      <DataTable columns={columns} data={merchandisers} searchPlaceholder="Search merchandisers..." />
    </div>
  );
}