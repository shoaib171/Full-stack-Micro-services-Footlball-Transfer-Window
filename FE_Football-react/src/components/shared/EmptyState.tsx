import { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  message: string;
}

export const EmptyState = ({ icon, message }: EmptyStateProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
      <div className="text-center">
        {icon}
        <p className="text-lg text-muted-foreground">{message}</p>
      </div>
    </div>
  );
};
