import { chromium, type Browser } from "playwright";
import { NextRequest } from "next/server";

export const runtime = "nodejs";

const A3_WIDTH = 420;
const A3_HEIGHT = 297;

const CSS_WIDTH = (A3_WIDTH / 25.4) * 96;
const CSS_HEIGHT = (A3_HEIGHT / 25.4) * 96;

const DEVICE_SCALE = 300 / 96;

export async function GET(request: NextRequest) {
  const format = request.nextUrl.searchParams.get("format");
  const pageId = request.nextUrl.searchParams.get("page");

  if (
    !["png", "pdf"].includes(format ?? "") ||
    !["1", "2", "all"].includes(pageId ?? "") ||
    (format === "png" && pageId === "all")
  ) {
    return new Response("Invalid export parameters", {
      status: 400,
    });
  }

  let browser: Browser | undefined;

  try {
    browser = await chromium.launch({
      channel: "chrome",
      headless: true,
    });

    const page = await browser.newPage({
      viewport: {
        width: Math.ceil(CSS_WIDTH),
        height: Math.ceil(CSS_HEIGHT * 2),
      },
      deviceScaleFactor: DEVICE_SCALE,
    });

    await page.goto("http://localhost:3000/catalog-print", {
      waitUntil: "networkidle",
    });

    /* =========================
       RESET EXPORT DOCUMENT
    ========================= */

    await page.evaluate(() => {
      const html = document.documentElement;
      const body = document.body;

      html.dir = "ltr";

      Object.assign(html.style, {
        margin: "0",
        padding: "0",
        border: "0",
        direction: "ltr",
      });

      Object.assign(body.style, {
        margin: "0",
        padding: "0",
        border: "0",
        direction: "ltr",
      });

      const main = document.getElementById("catalog-print");

      if (main) {
        Object.assign(main.style, {
          position: "relative",
          left: "0",
          top: "0",
          margin: "0",
          padding: "0",
          border: "0",
        });
      }

      window.scrollTo(0, 0);
    });

    /* =========================
       SELECT EXPORT PAGES
    ========================= */

    if (pageId !== "all") {
      await page.evaluate((id) => {
        document.querySelectorAll(".catalog-sheet").forEach((element) => {
          if (element.id !== `catalog-page-${id}`) {
            element.remove();
          }
        });
      }, pageId);
    }

    /* =========================
       WAIT FOR ASSETS
    ========================= */

    await page.evaluate(async () => {
      await document.fonts.ready;

      await Promise.all(
        Array.from(document.images).map((image) => image.decode()),
      );

      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      });
    });

    const filename =
      pageId === "all" ? "AtiHoosh-Catalog" : `AtiHoosh-Page-${pageId}`;

    /* =========================
       PNG EXPORT
    ========================= */

    if (format === "png") {
      const target = page.locator(`#catalog-page-${pageId}`);

      const bounds = await target.boundingBox();

      if (!bounds) {
        throw new Error("Catalog page not found.");
      }

      console.log("Catalog bounds:", bounds);

      const image = await page.screenshot({
        type: "png",
        scale: "device",
        animations: "disabled",
        clip: {
          x: bounds.x,
          y: bounds.y,
          width: Math.floor(bounds.width),
          height: Math.floor(bounds.height),
        },
      });

      return new Response(new Uint8Array(image), {
        headers: {
          "Content-Type": "image/png",
          "Content-Disposition": `attachment; filename="${filename}.png"`,
          "Cache-Control": "no-store",
        },
      });
    }

    /* =========================
       PDF EXPORT
    ========================= */

    await page.emulateMedia({
      media: "print",
    });

    const pdf = await page.pdf({
      format: "A3",
      landscape: true,
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
      scale: 1,

      margin: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
    });

    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Catalog export error:", error);

    return new Response(
      error instanceof Error ? error.message : String(error),
      {
        status: 500,
      },
    );
  } finally {
    await browser?.close();
  }
}
