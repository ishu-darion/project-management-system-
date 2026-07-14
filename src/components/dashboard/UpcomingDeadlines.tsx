import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function UpcomingDeadlines() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Deadlines</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <p>HRMS MVP - Jul 20</p>
        <p>Client Demo - Jul 24</p>
        <p>Version 1.0 - Jul 31</p>
      </CardContent>
    </Card>
  );
}