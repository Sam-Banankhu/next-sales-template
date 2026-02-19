// app/dashboard/locations/regions/[id]/page.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

// Dummy fetch
async function getRegion(id: string) {
  const mockRegions: Record<string, any> = {
    reg1: {
      id: "reg1",
      name: "Central Region",
      code: "CEN",
      population: 7500000,
      description: "The political and commercial heart of Malawi, home to the capital city Lilongwe.",
      createdAt: "2024-05-12",
      depotCount: 4,
      districtCount: 9,
    },
    reg2: {
      id: "reg2",
      name: "Northern Region",
      code: "NOR",
      population: 2800000,
      description: "Known for its scenic beauty, Lake Malawi shoreline, and cooler climate.",
      createdAt: "2024-06-03",
      depotCount: 2,
      districtCount: 6,
    },
    reg3: {
      id: "reg3",
      name: "Southern Region",
      code: "SOU",
      population: 8200000,
      description: "The most populous region, with major economic hubs Blantyre and Zomba.",
      createdAt: "2024-04-19",
      depotCount: 5,
      districtCount: 13,
    },
  };
  return mockRegions[id] || null;
}

export default async function RegionDetailPage({ params }: { params: { id: string } }) {
  const region = await getRegion(params.id);

  if (!region) {
    return (
      <div className="p-12 text-center text-muted-foreground">
        Region not found
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/locations/regions">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <MapPin className="h-8 w-8 text-primary" />
              {region.name}
            </h1>
            <p className="text-muted-foreground">Code: {region.code}</p>
          </div>
        </div>

        <Link href={`/dashboard/locations/regions/${region.id}/edit`}>
          <Button>Edit Region</Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Population</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{region.population.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Depots</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{region.depotCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Districts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{region.districtCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Created</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg">{region.createdAt}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">{region.description}</p>
        </CardContent>
      </Card>
    </div>
  );
}