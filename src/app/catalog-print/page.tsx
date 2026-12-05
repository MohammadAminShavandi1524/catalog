import PageTwo from "@/components/catalog/page-two/PageTwo";
import PageOne from "@/components/catalog/PageOne";

export default function CatalogPrint() {
  return (
    <main id="catalog-print" dir="ltr" className="relative m-0 w-max p-0">
      <div id="catalog-page-1" className="catalog-sheet">
        <PageOne />
      </div>

      <div id="catalog-page-2" className="catalog-sheet">
        <PageTwo />
      </div>
    </main>
  );
}
