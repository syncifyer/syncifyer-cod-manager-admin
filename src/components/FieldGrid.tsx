import type { ReactNode } from "react";

interface FieldGridProps {
  /** Columns on desktop (one column on small screens). */
  columns?: 1 | 2 | 3;
  children: ReactNode;
}

const columnClasses: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
};

/** Lays fields out side by side inside a section (like "Store Details": 2 columns). */
const FieldGrid = ({ columns = 2, children }: FieldGridProps) => {
  return (
    <div className={`grid gap-x-8 gap-y-6 ${columnClasses[columns] ?? columnClasses[2]}`}>
      {children}
    </div>
  );
};

export default FieldGrid;
