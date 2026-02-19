// app/dashboard/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Users, ShoppingCart, CreditCard } from "lucide-react";

export default function DashboardPage() {
  // Dummy stats
  const stats = [
    { title: "Total Users", value: "248", icon: Users, change: "+12%" },
    { title: "Active Orders", value: "1,342", icon: ShoppingCart, change: "+18.2%" },
    { title: "Credit Requests", value: "47", icon: CreditCard, change: "-3.1%" },
    { title: "Shops Covered", value: "189", icon: BarChart3, change: "+4.5%" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Samson. Here's what's happening today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.change.startsWith("+") ? (
                  <span className="text-green-600">{stat.change}</span>
                ) : (
                  <span className="text-red-600">{stat.change}</span>
                )}{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Placeholder sections */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Last 30 days activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              Chart placeholder (use Recharts / Tremor later)
            </div>
          </CardContent>
        </Card>

        {/* <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Pending Credit Requests</CardHeader>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {["Shop Mzuzu Fresh", "Lilongwe Market", "Blantyre Butchery"].map((shop) => (
                <li key={shop} className="flex justify-between">
                  <span>{shop}</span>
                  <span className="font-medium">MWK 145,000</span>
                </li>
              ))}
            </ul>
          </CardContent>

        </Card> */}
      </div>
    </div>

  );
}