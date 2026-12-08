import { cn } from "@/lib/utils";

export const BentoCard = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-gray-200/80 dark:border-gray-800",
        className,
      )}
    >
      {children}
    </div>
  );
};
