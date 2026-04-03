import { Alert, AlertTitle, AlertDescription } from "@ds/components/ui/alert";
import { Terminal, AlertCircle } from "lucide-react";

export function AlertDemo() {
  return (
    <div className="space-y-4 max-w-lg">
      <Alert>
        <Terminal className="size-4" />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>
          You can add components to your app using the CLI.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertCircle className="size-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Your session has expired. Please log in again.
        </AlertDescription>
      </Alert>
    </div>
  );
}
