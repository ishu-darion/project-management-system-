import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RecentTasks() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Tasks</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <p>Design Dashboard UI</p>
        <p>Create Login API</p>
        <p>Review Pull Requests</p>
      </CardContent>
    </Card>
  );
}