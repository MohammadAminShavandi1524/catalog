"use client";

import { useState } from "react";

import CatalogSheet from "@/components/catalog/CatalogSheet";
import PageOne from "@/components/catalog/PageOne";


import { exportImage, exportPDF, exportFullPDF } from "@/lib/catalog-export";
import PageTwo from "@/components/catalog/page-two/PageTwo";

export default function Home() {
  const [showGuide, setShowGuide] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  async function handleExport(action: () => Promise<void>) {
    setIsExporting(true);

    try {
      await action();
    } catch (error) {
      console.error(error);
      alert("خطا در دریافت خروجی کاتالوگ");
    } finally {
      setIsExporting(false);
    }
  }

  const buttonClass =
    "cursor-pointer rounded-lg bg-primary px-5 py-2.5 text-sm text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <main className="min-h-screen bg-secondary-bg p-6">
      {/* Header */}
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-background p-5">
        <div>
          <h1 className="text-xl font-bold text-primary">کاتالوگ آرکات</h1>

          <p
            lang="en"
            dir="ltr"
            className="mt-1 font-Montserrat text-sm text-muted-foreground"
          >
            RCUT Catalog — A3 Landscape
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowGuide(!showGuide)}
            className="cursor-pointer rounded-lg border border-border-secondary px-5 py-2.5 text-sm"
          >
            {showGuide ? "مخفی کردن خط راهنما" : "نمایش خط راهنما"}
          </button>

          <button
            disabled={isExporting}
            className={buttonClass}
            onClick={() =>
              handleExport(() =>
                exportFullPDF(
                  ["catalog-page-1", "catalog-page-2"],
                  "RCUT-Catalog",
                ),
              )
            }
          >
            {isExporting ? "در حال دریافت خروجی..." : "دریافت PDF کامل"}
          </button>
        </div>
      </header>

      {/* Page One */}
      <section className="mb-14">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-primary">
              صفحه اول — جلد بیرونی
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              ۴۲۰ × ۲۹۷ میلی‌متر
            </p>
          </div>

          <div className="flex gap-3">
            <button
              disabled={isExporting}
              className={buttonClass}
              onClick={() =>
                handleExport(() => exportImage("catalog-page-1", "RCUT-Page-1"))
              }
            >
              PNG
            </button>

            <button
              disabled={isExporting}
              className={buttonClass}
              onClick={() =>
                handleExport(() => exportPDF("catalog-page-1", "RCUT-Page-1"))
              }
            >
              PDF
            </button>
          </div>
        </div>

        <CatalogSheet id="catalog-page-1" showGuide={showGuide}>
          <PageOne />
        </CatalogSheet>
      </section>

      {/* Page Two */}
      <section className="mb-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-primary">
              صفحه دوم — جلد داخلی
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              ۴۲۰ × ۲۹۷ میلی‌متر
            </p>
          </div>

          <div className="flex gap-3">
            <button
              disabled={isExporting}
              className={buttonClass}
              onClick={() =>
                handleExport(() => exportImage("catalog-page-2", "RCUT-Page-2"))
              }
            >
              PNG
            </button>

            <button
              disabled={isExporting}
              className={buttonClass}
              onClick={() =>
                handleExport(() => exportPDF("catalog-page-2", "RCUT-Page-2"))
              }
            >
              PDF
            </button>
          </div>
        </div>

        <CatalogSheet id="catalog-page-2" showGuide={showGuide}>
          <PageTwo />
        </CatalogSheet>
      </section>
    </main>
  );
}
