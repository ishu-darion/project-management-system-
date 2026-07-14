import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <p>Aishu completed Task #21</p>
        <p>Pavan created a new project</p>
        <p>Raghava updated Sprint 4</p>
      </CardContent>
    </Card>
  );
}