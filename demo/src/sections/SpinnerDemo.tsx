import { Spinner } from "@ds/components/ui/spinner";

export function SpinnerDemo() {
  return (
    <div className="flex items-center gap-6">
      <Spinner />
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner />
        Loading data...
      </div>
    </div>
  );
}
