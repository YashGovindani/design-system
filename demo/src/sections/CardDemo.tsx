import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@ds/components/ui/card";
import { Button } from "@ds/components/ui/button";
import { Input } from "@ds/components/ui/input";
import { Label } from "@ds/components/ui/label";

export function CardDemo() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Create project</CardTitle>
          <CardDescription>Deploy your new project in one-click.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Name of your project" />
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">Cancel</Button>
          <Button>Deploy</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>You have 3 unread messages.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {["Your call has been confirmed.", "You have a new message!", "Your subscription is expiring."].map((msg, i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg border p-3">
                <div className="size-2 rounded-full bg-primary" />
                <p className="text-sm">{msg}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
