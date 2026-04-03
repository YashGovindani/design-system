import { useState, useEffect, type ComponentType } from "react";
import { Moon, Sun, Menu } from "lucide-react";
import { Button } from "@ds/components/ui/button";
import { Separator } from "@ds/components/ui/separator";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
} from "@ds/components/ui/sheet";

import { Sidebar, type PageId } from "./components/Sidebar";
import { DashboardOverview } from "./components/DashboardOverview";
import { ComponentPage } from "./components/ComponentPage";

import { ButtonDemo } from "./sections/ButtonDemo";
import { InputDemo } from "./sections/InputDemo";
import { CardDemo } from "./sections/CardDemo";
import { DialogDemo } from "./sections/DialogDemo";
import { BadgeDemo } from "./sections/BadgeDemo";
import { AlertDemo } from "./sections/AlertDemo";
import { AvatarDemo } from "./sections/AvatarDemo";
import { CheckboxDemo } from "./sections/CheckboxDemo";
import { SelectDemo } from "./sections/SelectDemo";
import { TabsDemo } from "./sections/TabsDemo";
import { TooltipDemo } from "./sections/TooltipDemo";
import { ProgressDemo } from "./sections/ProgressDemo";
import { SwitchDemo } from "./sections/SwitchDemo";
import { SliderDemo } from "./sections/SliderDemo";
import { TableDemo } from "./sections/TableDemo";
import { AccordionDemo } from "./sections/AccordionDemo";
import { DropdownMenuDemo } from "./sections/DropdownMenuDemo";
import { SheetDemo } from "./sections/SheetDemo";
import { SkeletonDemo } from "./sections/SkeletonDemo";
import { TextareaDemo } from "./sections/TextareaDemo";
import { RadioGroupDemo } from "./sections/RadioGroupDemo";
import { ToggleDemo } from "./sections/ToggleDemo";
import { SeparatorDemo } from "./sections/SeparatorDemo";
import { ScrollAreaDemo } from "./sections/ScrollAreaDemo";
import { PopoverDemo } from "./sections/PopoverDemo";
import { CalendarDemo } from "./sections/CalendarDemo";
import { BreadcrumbDemo } from "./sections/BreadcrumbDemo";
import { PaginationDemo } from "./sections/PaginationDemo";
import { KbdDemo } from "./sections/KbdDemo";
import { SpinnerDemo } from "./sections/SpinnerDemo";

const componentMap: Record<string, { label: string; component: ComponentType }> =
  {
    buttons: { label: "Button", component: ButtonDemo },
    input: { label: "Input", component: InputDemo },
    textarea: { label: "Textarea", component: TextareaDemo },
    card: { label: "Card", component: CardDemo },
    dialog: { label: "Dialog", component: DialogDemo },
    sheet: { label: "Sheet", component: SheetDemo },
    badge: { label: "Badge", component: BadgeDemo },
    alert: { label: "Alert", component: AlertDemo },
    avatar: { label: "Avatar", component: AvatarDemo },
    checkbox: { label: "Checkbox", component: CheckboxDemo },
    "radio-group": { label: "Radio Group", component: RadioGroupDemo },
    select: { label: "Select", component: SelectDemo },
    switch: { label: "Switch", component: SwitchDemo },
    slider: { label: "Slider", component: SliderDemo },
    toggle: { label: "Toggle", component: ToggleDemo },
    tabs: { label: "Tabs", component: TabsDemo },
    tooltip: { label: "Tooltip", component: TooltipDemo },
    popover: { label: "Popover", component: PopoverDemo },
    "dropdown-menu": { label: "Dropdown Menu", component: DropdownMenuDemo },
    accordion: { label: "Accordion", component: AccordionDemo },
    table: { label: "Table", component: TableDemo },
    progress: { label: "Progress", component: ProgressDemo },
    skeleton: { label: "Skeleton", component: SkeletonDemo },
    "scroll-area": { label: "Scroll Area", component: ScrollAreaDemo },
    separator: { label: "Separator", component: SeparatorDemo },
    calendar: { label: "Calendar", component: CalendarDemo },
    breadcrumb: { label: "Breadcrumb", component: BreadcrumbDemo },
    pagination: { label: "Pagination", component: PaginationDemo },
    kbd: { label: "Kbd", component: KbdDemo },
    spinner: { label: "Spinner", component: SpinnerDemo },
  };

function getInitialPage(): PageId {
  const hash = window.location.hash.slice(1);
  if (hash && (hash === "overview" || hash in componentMap)) return hash;
  return "overview";
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Sync hash
  useEffect(() => {
    window.location.hash = currentPage;
  }, [currentPage]);

  useEffect(() => {
    function onHash() {
      const hash = window.location.hash.slice(1);
      if (hash === "overview" || hash in componentMap) setCurrentPage(hash);
    }
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function navigate(page: PageId) {
    setCurrentPage(page);
    setMobileOpen(false);
  }

  // Render content
  let content: React.ReactNode;
  if (currentPage === "overview") {
    content = <DashboardOverview />;
  } else {
    const entry = componentMap[currentPage];
    if (entry) {
      content = (
        <ComponentPage title={entry.label}>
          <entry.component />
        </ComponentPage>
      );
    } else {
      content = <DashboardOverview />;
    }
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="flex h-screen flex-col bg-background text-foreground">
        {/* Header */}
        <header className="shrink-0 border-b bg-background/80 backdrop-blur-sm">
          <div className="flex h-14 items-center gap-4 px-4 lg:px-6">
            {/* Mobile menu button */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon-sm" className="lg:hidden">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0" showCloseButton={false}>
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <Sidebar currentPage={currentPage} onNavigate={navigate} />
              </SheetContent>
            </Sheet>

            <div className="flex-1">
              <h1 className="text-base font-semibold tracking-tight">
                Design System
              </h1>
              <p className="hidden text-xs text-muted-foreground sm:block">
                Zinc base / Indigo theme / Lucide icons
              </p>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDark(!dark)}
            >
              {dark ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </Button>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-60 shrink-0 border-r bg-background overflow-y-auto">
            <Sidebar currentPage={currentPage} onNavigate={navigate} />
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0 overflow-y-auto p-6 lg:p-8">
            <div className="mx-auto max-w-6xl">{content}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
