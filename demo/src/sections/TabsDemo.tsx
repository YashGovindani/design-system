import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ds/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@ds/components/ui/card";

export function TabsDemo() {
  return (
    <Tabs defaultValue="account" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Make changes to your account here.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Manage your account settings and preferences.
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="password">
        <Card>
          <CardHeader>
            <CardTitle>Password</CardTitle>
            <CardDescription>Change your password here.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Update your password to keep your account secure.
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="settings">
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
            <CardDescription>Manage your preferences.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Customize your experience with app settings.
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
