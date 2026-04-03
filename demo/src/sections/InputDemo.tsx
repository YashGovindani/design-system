import { Input } from "@ds/components/ui/input";
import { Label } from "@ds/components/ui/label";

export function InputDemo() {
  return (
    <div className="space-y-6 max-w-sm">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="name@example.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="disabled">Disabled</Label>
        <Input id="disabled" disabled placeholder="Disabled input" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="file">File Upload</Label>
        <Input id="file" type="file" />
      </div>
    </div>
  );
}
