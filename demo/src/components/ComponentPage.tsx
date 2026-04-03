import type { ReactNode } from "react";
import { Separator } from "@ds/components/ui/separator";

export function ComponentPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1 text-muted-foreground">
          Examples and usage of the {title} component.
        </p>
      </div>
      <Separator className="mb-8" />
      <div className="rounded-xl border bg-card p-6">{children}</div>
    </div>
  );
}
