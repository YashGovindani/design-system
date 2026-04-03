import { Textarea } from "@ds/components/ui/textarea";
import { Label } from "@ds/components/ui/label";

export function TextareaDemo() {
  return (
    <div className="space-y-6 max-w-sm">
      <div className="space-y-2">
        <Label htmlFor="message">Your message</Label>
        <Textarea id="message" placeholder="Type your message here..." />
      </div>
      <div className="space-y-2">
        <Label htmlFor="disabled-ta">Disabled</Label>
        <Textarea id="disabled-ta" disabled placeholder="Disabled textarea" />
      </div>
    </div>
  );
}
