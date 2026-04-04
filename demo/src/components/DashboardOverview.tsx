import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@ds/components/ui/card";
import { Button } from "@ds/components/ui/button";
import { Input } from "@ds/components/ui/input";
import { Label } from "@ds/components/ui/label";
import { Avatar } from "@ds/components/ui/avatar";
import { Badge } from "@ds/components/ui/badge";
import { Switch } from "@ds/components/ui/switch";
import { Checkbox } from "@ds/components/ui/checkbox";
import { Progress } from "@ds/components/ui/progress";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@ds/components/ui/chart";
import {
  DollarSign,
  Users,
  CreditCard,
  Activity,
  ArrowUpRight,
  Mail,
  Loader2,
  ChevronRight,
} from "lucide-react";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

// --- Stat Cards ---

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1% from last month",
    icon: DollarSign,
  },
  {
    title: "Subscriptions",
    value: "+2,350",
    change: "+180.1% from last month",
    icon: Users,
  },
  {
    title: "Sales",
    value: "+12,234",
    change: "+19% from last month",
    icon: CreditCard,
  },
  {
    title: "Active Now",
    value: "+573",
    change: "+201 since last hour",
    icon: Activity,
  },
];

// --- Chart Data ---

const chartData = [
  { month: "Jan", revenue: 4500 },
  { month: "Feb", revenue: 3800 },
  { month: "Mar", revenue: 5200 },
  { month: "Apr", revenue: 4900 },
  { month: "May", revenue: 6800 },
  { month: "Jun", revenue: 5900 },
  { month: "Jul", revenue: 4200 },
  { month: "Aug", revenue: 7100 },
  { month: "Sep", revenue: 6200 },
  { month: "Oct", revenue: 5800 },
  { month: "Nov", revenue: 8200 },
  { month: "Dec", revenue: 7400 },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

// --- Recent Sales ---

const recentSales = [
  { name: "Olivia Martin", email: "olivia@email.com", amount: "+$1,999.00" },
  { name: "Jackson Lee", email: "jackson@email.com", amount: "+$39.00" },
  {
    name: "Isabella Nguyen",
    email: "isabella@email.com",
    amount: "+$299.00",
  },
  { name: "William Kim", email: "will@email.com", amount: "+$99.00" },
  { name: "Sofia Davis", email: "sofia@email.com", amount: "+$39.00" },
];

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Row 1 — Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} size="sm">
            <CardHeader className="flex-row items-center justify-between pb-1">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Row 2 — Chart + Recent Sales */}
      <div className="grid gap-4 lg:grid-cols-7">
        {/* Chart */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>Monthly revenue for the year</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart
                data={chartData}
                margin={{ top: 0, right: 0, bottom: 0, left: -20 }}
              >
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                  cursor={false}
                />
                <Bar
                  dataKey="revenue"
                  fill="var(--color-revenue)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Recent Sales */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>You made 265 sales this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {recentSales.map((sale) => (
                <div key={sale.email} className="flex items-center gap-3">
                  <Avatar className="size-9 bg-muted text-xs font-medium flex items-center justify-center">
                    {sale.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-none">
                      {sale.name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground truncate">
                      {sale.email}
                    </p>
                  </div>
                  <span className="text-sm font-medium">{sale.amount}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 3 — Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Buttons</CardTitle>
          <CardDescription>
            All button variants and sizes using the current theme.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Variants */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Variants</Label>
            <div className="flex flex-wrap gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>

          {/* Sizes */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Sizes</Label>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="xs">Extra Small</Button>
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>

          {/* With icons */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">With Icons</Label>
            <div className="flex flex-wrap gap-2">
              <Button>
                <Mail className="size-4" data-icon="inline-start" />
                Login with Email
              </Button>
              <Button variant="outline">
                Next
                <ChevronRight className="size-4" data-icon="inline-end" />
              </Button>
              <Button disabled>
                <Loader2 className="size-4 animate-spin" data-icon="inline-start" />
                Please wait
              </Button>
              <Button variant="secondary">
                <Mail className="size-4" data-icon="inline-start" />
                Secondary
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Row 4 — Form + Notifications */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Create Account Form */}
        <Card>
          <CardHeader>
            <CardTitle>Create Account</CardTitle>
            <CardDescription>
              Enter your information to get started.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="first-name">First name</Label>
                <Input id="first-name" placeholder="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last-name">Last name</Label>
                <Input id="last-name" placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              Create account
              <ArrowUpRight className="size-4" data-icon="inline-end" />
            </Button>
          </CardFooter>
        </Card>

        {/* Notifications / Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Configure how you receive notifications.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Push Notifications</Label>
                <p className="text-xs text-muted-foreground">
                  Send notifications to device.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <p className="text-xs text-muted-foreground">
                  Receive emails about activity.
                </p>
              </div>
              <Switch />
            </div>
            <div className="space-y-3">
              <Label className="text-sm font-medium">Notify me about</Label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Checkbox id="n1" defaultChecked />
                  <Label htmlFor="n1" className="font-normal">
                    All new messages
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="n2" />
                  <Label htmlFor="n2" className="font-normal">
                    Direct messages and mentions
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="n3" />
                  <Label htmlFor="n3" className="font-normal">
                    Nothing
                  </Label>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Upload progress</Label>
              <Progress value={68} />
              <p className="text-xs text-muted-foreground">68% complete</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 4 — Misc components strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-sm">Badges</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-sm">Team</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex -space-x-2">
              {["OM", "JL", "IN", "WK", "SD"].map((initials) => (
                <Avatar
                  key={initials}
                  className="size-8 border-2 border-background bg-muted text-xs font-medium flex items-center justify-center"
                >
                  {initials}
                </Avatar>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-sm">Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>CPU Usage</span>
                <span className="text-muted-foreground">45%</span>
              </div>
              <Progress value={45} />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Memory</span>
                <span className="text-muted-foreground">72%</span>
              </div>
              <Progress value={72} />
            </div>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-sm">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                Deploy
              </Button>
              <Button variant="outline" size="sm">
                Rollback
              </Button>
              <Button variant="outline" size="sm">
                Logs
              </Button>
              <Button variant="outline" size="sm">
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
