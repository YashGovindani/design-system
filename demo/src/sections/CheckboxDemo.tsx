import { Checkbox } from "@ds/components/ui/checkbox";
import { Label } from "@ds/components/ui/label";

export function CheckboxDemo() {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="marketing" defaultChecked />
        <Label htmlFor="marketing">Receive marketing emails</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="disabled-cb" disabled />
        <Label htmlFor="disabled-cb" className="text-muted-foreground">Disabled</Label>
      </div>
    </div>
  );
}
