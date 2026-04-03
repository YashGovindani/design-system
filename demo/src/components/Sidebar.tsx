import { Button } from "@ds/components/ui/button";
import { ScrollArea } from "@ds/components/ui/scroll-area";
import { Separator } from "@ds/components/ui/separator";
import {
  LayoutDashboard,
  Square,
  FormInput,
  Table2,
  MessageSquare,
  Navigation,
} from "lucide-react";

export type PageId = "overview" | string;

const categories = [
  {
    label: "Layout",
    icon: Square,
    items: [
      { id: "card", label: "Card" },
      { id: "separator", label: "Separator" },
      { id: "scroll-area", label: "Scroll Area" },
    ],
  },
  {
    label: "Forms",
    icon: FormInput,
    items: [
      { id: "buttons", label: "Button" },
      { id: "input", label: "Input" },
      { id: "textarea", label: "Textarea" },
      { id: "checkbox", label: "Checkbox" },
      { id: "radio-group", label: "Radio Group" },
      { id: "select", label: "Select" },
      { id: "switch", label: "Switch" },
      { id: "slider", label: "Slider" },
      { id: "toggle", label: "Toggle" },
      { id: "calendar", label: "Calendar" },
    ],
  },
  {
    label: "Data Display",
    icon: Table2,
    items: [
      { id: "table", label: "Table" },
      { id: "badge", label: "Badge" },
      { id: "avatar", label: "Avatar" },
      { id: "kbd", label: "Kbd" },
      { id: "skeleton", label: "Skeleton" },
      { id: "spinner", label: "Spinner" },
      { id: "progress", label: "Progress" },
    ],
  },
  {
    label: "Feedback",
    icon: MessageSquare,
    items: [
      { id: "alert", label: "Alert" },
      { id: "dialog", label: "Dialog" },
      { id: "sheet", label: "Sheet" },
      { id: "popover", label: "Popover" },
      { id: "tooltip", label: "Tooltip" },
    ],
  },
  {
    label: "Navigation",
    icon: Navigation,
    items: [
      { id: "tabs", label: "Tabs" },
      { id: "accordion", label: "Accordion" },
      { id: "breadcrumb", label: "Breadcrumb" },
      { id: "dropdown-menu", label: "Dropdown Menu" },
      { id: "pagination", label: "Pagination" },
    ],
  },
];

export function Sidebar({
  currentPage,
  onNavigate,
}: {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="p-4">
        <Button
          variant={currentPage === "overview" ? "secondary" : "ghost"}
          className="w-full justify-start gap-2"
          onClick={() => onNavigate("overview")}
        >
          <LayoutDashboard className="size-4" />
          Overview
        </Button>
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {categories.map((cat) => (
            <div key={cat.label}>
              <div className="mb-2 flex items-center gap-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <cat.icon className="size-3.5" />
                {cat.label}
              </div>
              <div className="space-y-0.5">
                {cat.items.map((item) => (
                  <Button
                    key={item.id}
                    variant={currentPage === item.id ? "secondary" : "ghost"}
                    size="sm"
                    className="w-full justify-start text-sm font-normal"
                    onClick={() => onNavigate(item.id)}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

export { categories };
