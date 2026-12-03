import type { ReactNode } from "react";

interface CatalogSheetProps {
  id: string;
  children: ReactNode;
  showGuide?: boolean;
}

export default function CatalogSheet({
  id,
  children,
  showGuide = true,
}: CatalogSheetProps) {
  return (
    <div className="w-full overflow-x-auto p-4">
      <div className="relative mx-auto w-fit border border-border-secondary shadow-lg">
        <div id={id} className="catalog-sheet">
          {children}
        </div>

        {showGuide && <div className="catalog-fold-line" />}
      </div>
    </div>
  );
}
