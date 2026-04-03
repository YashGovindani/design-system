import { Toggle } from "@ds/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@ds/components/ui/toggle-group";
import { Bold, Italic, Underline } from "lucide-react";

export function ToggleDemo() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">Single Toggle</h3>
        <div className="flex gap-2">
          <Toggle aria-label="Toggle bold"><Bold className="size-4" /></Toggle>
          <Toggle aria-label="Toggle italic"><Italic className="size-4" /></Toggle>
          <Toggle aria-label="Toggle underline"><Underline className="size-4" /></Toggle>
        </div>
      </div>
      <div>
        <h3 className="mb-3 text-sm font-medium text-muted-foreground">Toggle Group</h3>
        <ToggleGroup type="multiple">
          <ToggleGroupItem value="bold" aria-label="Toggle bold"><Bold className="size-4" /></ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Toggle italic"><Italic className="size-4" /></ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Toggle underline"><Underline className="size-4" /></ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  );
}
