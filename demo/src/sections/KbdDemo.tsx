import { Kbd } from "@ds/components/ui/kbd";

export function KbdDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-muted-foreground">Press</span>
      <Kbd>Ctrl</Kbd>
      <span className="text-sm text-muted-foreground">+</span>
      <Kbd>K</Kbd>
      <span className="text-sm text-muted-foreground">to open command palette</span>
    </div>
  );
}
