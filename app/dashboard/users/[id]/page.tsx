// app/dashboard/users/[id]/page.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Dummy data fetch simulation
async function getUser(id: string) {
  // In real app → fetch(`/api/users/${id}`)
  const users: Record<string, any> = {
    "1": { id: "1", firstName: "Samson", lastName: "Banankhu", email: "samson@example.com", phone: "0999123456", role: "Admin", active: true, createdAt: "2025-01-15" },
    "2": { id: "2", firstName: "Mary", lastName: "Phiri", email: "mary@centralpoultry.mw", phone: "0888123456", role: "Sales Manager", active: true, createdAt: "2025-03-22" },
  };
  return users[id] || null;
}

export default async function UserDetailPage({ params }: { params: { id: string } }) {
  const user = await getUser(params.id);

  if (!user) {
    return <div className="p-8 text-center">User not found</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/users">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">
          {user.firstName} {user.lastName}
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Details</CardTitle>
          <CardDescription>Personal and account information</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Full Name</dt>
              <dd className="mt-1 text-lg">{user.firstName} {user.lastName}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Role</dt>
              <dd className="mt-1">
                <Badge variant="secondary" className="text-base px-4 py-1">
                  {user.role.replace("_", " ")}
                </Badge>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Email</dt>
              <dd className="mt-1">{user.email || "—"}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Phone</dt>
              <dd className="mt-1">{user.phone}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Status</dt>
              <dd className="mt-1">
                <Badge variant={user.active ? "default" : "destructive"}>
                  {user.active ? "Active" : "Inactive"}
                </Badge>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Created</dt>
              <dd className="mt-1">{user.createdAt}</dd>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Link href={`/dashboard/users/${user.id}/edit`}>
          <Button>Edit User</Button>
        </Link>
      </div>
    </div>
  );
}