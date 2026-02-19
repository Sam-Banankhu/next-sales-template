// app/dashboard/assignments/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Building2, Store, Users } from "lucide-react";

export default function AssignmentsOverviewPage() {
  const assignmentTypes = [
    {
      title: "Depot Assignments",
      description: "Sales managers assigned to manage specific depots and route categories",
      icon: Building2,
      href: "/dashboard/assignments/depot-assignments",
      stats: "18 Active Assignments",
      color: "text-blue-600",
    },
    {
      title: "Shop Assignments",
      description: "Merchandisers assigned to individual shops for display, stock & hygiene checks",
      icon: Store,
      href: "/dashboard/assignments/shop-assignments",
      stats: "342 Active Shop Assignments",
      color: "text-green-600",
    },
    {
      title: "Manager Assignments",
      description: "Sales managers supervising merchandisers, telesellers and other field staff",
      icon: Users,
      href: "/dashboard/assignments/manager-assignments",
      stats: "47 Active Supervisions",
      color: "text-purple-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Assignments</h1>
        <p className="text-muted-foreground">
          Manage assignments of sales managers to depots, merchandisers to shops, and supervision relationships
        </p>
      </div>

      {/* Main cards grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {assignmentTypes.map((type) => (
          <Card
            key={type.title}
            className="hover:shadow-md transition-shadow border-t-4"
            style={{ borderTopColor: type.color.replace("text-", "border-") }}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <type.icon className={`h-6 w-6 ${type.color}`} />
                  <CardTitle>{type.title}</CardTitle>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {type.stats}
                </span>
              </div>
              <CardDescription className="pt-1">{type.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" asChild className="w-full">
                <Link href={type.href}>View {type.title}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Optional summary stats card */}
      <Card>
        <CardHeader>
          <CardTitle>Assignment Summary</CardTitle>
          <CardDescription>Quick overview of current assignment activity</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-sm text-muted-foreground">Total Active Assignments</p>
            <p className="text-3xl font-bold">407</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Assignments Expiring Soon</p>
            <p className="text-3xl font-bold text-amber-600">14</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pending Re-assignments</p>
            <p className="text-3xl font-bold text-red-600">5</p>
          </div>
        </CardContent>
      </Card>

      {/* Optional quick actions */}
      <div className="flex flex-wrap gap-4">
        <Button asChild variant="outline">
          <Link href="/dashboard/assignments/depot-assignments/create">
            Assign Manager to Depot
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/assignments/shop-assignments/create">
            Assign Merchandiser to Shop
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/assignments/manager-assignments/create">
            Create Supervision Assignment
          </Link>
        </Button>
      </div>
    </div>
  );
}