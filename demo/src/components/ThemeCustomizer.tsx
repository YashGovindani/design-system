import { Moon, Sun, RotateCcw, Palette } from "lucide-react";
import { Button } from "@ds/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ds/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@ds/components/ui/popover";
import { useTheme } from "@ds/themes/theme-provider";
import type { RadiusValue } from "@ds/themes/theme-data";

function ThemeControls({ className }: { className?: string }) {
  const {
    config,
    setBaseColor,
    setPrimaryColor,
    setRadius,
    toggleMode,
    resetTheme,
    options,
  } = useTheme();

  return (
    <div className={className}>
      {/* Base color */}
      <Select value={config.baseColor} onValueChange={setBaseColor}>
        <SelectTrigger className="h-8 w-[100px] text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.baseColors.map((c) => (
            <SelectItem key={c.name} value={c.name} className="text-xs">
              {c.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Primary color */}
      <Select value={config.primaryColor} onValueChange={setPrimaryColor}>
        <SelectTrigger className="h-8 w-[110px] text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.primaryColors.map((c) => (
            <SelectItem key={c.name} value={c.name} className="text-xs">
              <span className="flex items-center gap-2">
                <span
                  className="inline-block size-2.5 rounded-full shrink-0"
                  style={{ background: c.swatch }}
                />
                {c.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Radius */}
      <Select
        value={String(config.radius)}
        onValueChange={(v) => setRadius(Number(v) as RadiusValue)}
      >
        <SelectTrigger className="h-8 w-[80px] text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.radiusValues.map((r) => (
            <SelectItem key={r} value={String(r)} className="text-xs">
              {r}rem
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Dark mode toggle */}
      <Button variant="ghost" size="icon-sm" onClick={toggleMode}>
        {config.mode === "dark" ? (
          <Sun className="size-4" />
        ) : (
          <Moon className="size-4" />
        )}
      </Button>

      {/* Reset */}
      <Button variant="ghost" size="icon-sm" onClick={resetTheme}>
        <RotateCcw className="size-3.5" />
      </Button>
    </div>
  );
}

export function ThemeCustomizer() {
  return (
    <>
      {/* Desktop: inline controls */}
      <ThemeControls className="hidden md:flex items-center gap-2" />

      {/* Mobile: popover */}
      <div className="md:hidden">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon-sm">
              <Palette className="size-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-auto">
            <ThemeControls className="flex flex-col gap-2" />
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
}
