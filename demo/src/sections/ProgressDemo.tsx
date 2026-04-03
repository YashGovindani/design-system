import { Progress } from "@ds/components/ui/progress";

export function ProgressDemo() {
  return (
    <div className="space-y-4 max-w-sm">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">25%</p>
        <Progress value={25} />
      </div>
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">60%</p>
        <Progress value={60} />
      </div>
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">90%</p>
        <Progress value={90} />
      </div>
    </div>
  );
}
