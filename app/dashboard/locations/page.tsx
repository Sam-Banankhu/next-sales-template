// app/dashboard/locations/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin, Building2, Route, Store } from "lucide-react";

export default function LocationsOverviewPage() {
  const sections = [
    {
      title: "Regions",
      description: "Manage top-level geographic divisions (Central, Northern, Southern)",
      icon: MapPin,
      href: "/dashboard/locations/regions",
      stats: "3 Regions",
    },
    {
      title: "Depots",
      description: "Distribution centers and warehouses linked to regions",
      icon: Building2,
      href: "/dashboard/locations/depots",
      stats: "11 Depots",
    },
    {
      title: "Routes",
      description: "Sales & delivery routes grouped by depot and category",
      icon: Route,
      href: "/dashboard/locations/routes",
      stats: "87 Active Routes",
    },
    {
      title: "Shops",
      description: "Retail outlets, supermarkets, butcheries & kiosks",
      icon: Store,
      href: "/dashboard/locations/shops",
      stats: "1,342 Shops",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Locations</h1>
        <p className="text-muted-foreground">
          Manage the geographic hierarchy: regions → depots → routes → shops
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {sections.map((section) => (
          <Card key={section.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <section.icon className="h-6 w-6 text-primary" />
                  <CardTitle>{section.title}</CardTitle>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {section.stats}
                </span>
              </div>
              <CardDescription className="pt-1">{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" asChild className="w-full">
                <Link href={section.href}>View {section.title}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Optional: quick stats or recent activity */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
          <CardDescription>Current location hierarchy overview</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm text-muted-foreground">Total Shops</p>
            <p className="text-2xl font-bold">1,342</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Active Routes</p>
            <p className="text-2xl font-bold">87</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Operational Depots</p>
            <p className="text-2xl font-bold">11</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Regions Covered</p>
            <p className="text-2xl font-bold">3</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}