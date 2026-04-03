import { Slider } from "@ds/components/ui/slider";

export function SliderDemo() {
  return (
    <div className="space-y-6 max-w-sm">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Default</p>
        <Slider defaultValue={[50]} max={100} step={1} />
      </div>
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Range</p>
        <Slider defaultValue={[25, 75]} max={100} step={1} />
      </div>
    </div>
  );
}
