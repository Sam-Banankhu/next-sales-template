// app/dashboard/teams/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, UserCog, HardHat } from "lucide-react";

export default function TeamsOverviewPage() {
  const teams = [
    {
      title: "Sales Managers",
      description: "Field supervisors managing telesellers, merchandisers and routes",
      icon: UserCog,
      href: "/dashboard/teams/sales-managers",
      stats: "12 Active Managers",
      color: "text-blue-600",
    },
    {
      title: "Merchandisers",
      description: "In-store team responsible for display, stock and hygiene",
      icon: HardHat,
      href: "/dashboard/teams/merchandisers",
      stats: "38 Active Merchandisers",
      color: "text-green-600",
    },
    {
      title: "Finance Team",
      description: "Handles credit approvals, payments and financial oversight",
      icon: Users,
      href: "/dashboard/teams/finance",
      stats: "5 Active Members",
      color: "text-purple-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Teams</h1>
        <p className="text-muted-foreground">
          Manage internal teams: sales managers, merchandisers and finance staff
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => (
          <Card
            key={team.title}
            className="hover:shadow-md transition-shadow border-t-4"
            style={{ borderTopColor: team.color.replace("text-", "border-") }}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <team.icon className={`h-6 w-6 ${team.color}`} />
                  <CardTitle>{team.title}</CardTitle>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {team.stats}
                </span>
              </div>
              <CardDescription className="pt-1">{team.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" asChild className="w-full">
                <Link href={team.href}>View {team.title}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Optional quick stats row */}
      <Card>
        <CardHeader>
          <CardTitle>Team Overview</CardTitle>
          <CardDescription>Current team size and activity</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-sm text-muted-foreground">Total Team Members</p>
            <p className="text-3xl font-bold">55</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Active Assignments</p>
            <p className="text-3xl font-bold">1,420</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pending Reviews</p>
            <p className="text-3xl font-bold text-amber-600">7</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}