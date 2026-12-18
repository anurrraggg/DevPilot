"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type ErrorAlertProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
};

export function ErrorAlert({
  title = "Something went wrong",
  message,
  onRetry,
}: ErrorAlertProps) {
  return (
    <Alert variant="destructive">
      <AlertCircle />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
      {onRetry && (
        <AlertAction>
          <Button variant="ghost" size="sm" onClick={onRetry} className="gap-1.5">
            <RefreshCw aria-hidden="true" className="size-3.5" />
            Retry
          </Button>
        </AlertAction>
      )}
    </Alert>
  );
}
