import { Button } from "@ds/components/ui/button";
import { Mail, Loader2, ChevronRight, Plus } from "lucide-react";

export function ButtonDemo() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">Variants</h3>
        <div className="flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </div>
      <div>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">Sizes</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="xs">Extra Small</Button>
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon"><Plus className="size-4" /></Button>
        </div>
      </div>
      <div>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">With Icons</h3>
        <div className="flex flex-wrap gap-3">
          <Button><Mail data-icon="inline-start" className="size-4" /> Login with Email</Button>
          <Button variant="outline">Next <ChevronRight data-icon="inline-end" className="size-4" /></Button>
          <Button disabled><Loader2 className="size-4 animate-spin" /> Loading...</Button>
        </div>
      </div>
    </div>
  );
}
