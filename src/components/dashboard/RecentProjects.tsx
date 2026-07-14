import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RecentProjects() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Projects</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <p>Enterprise HRMS</p>
        <p>Customer Portal</p>
        <p>AI Analytics Dashboard</p>
      </CardContent>
    </Card>
  );
}