import { chromium, type Browser } from "playwright";
import { NextRequest } from "next/server";

import {
  PDFDocument,
  pushGraphicsState,
  popGraphicsState,
  rectangle,
  clip,
  endPath,
} from "pdf-lib";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* =========================
   CATALOG DIMENSIONS
========================= */

const A3_WIDTH = 420;
const A3_HEIGHT = 297;

const CSS_PPI = 96;
const EXPORT_PPI = 300;

const CSS_WIDTH = (A3_WIDTH / 25.4) * CSS_PPI;
const CSS_HEIGHT = (A3_HEIGHT / 25.4) * CSS_PPI;

const DEVICE_SCALE = EXPORT_PPI / CSS_PPI;

const MM_TO_PT = 72 / 25.4;
const BLEED_MM = 3;

/* =========================
   PDF SIZE NORMALIZATION
========================= */

async function normalizeCatalogPDF(
  bytes: Uint8Array,
  expectedPages: number,
): Promise<Uint8Array> {
  const document = await PDFDocument.load(bytes, {
    updateMetadata: false,
  });

  const pages = document.getPages();

  if (pages.length !== expectedPages) {
    throw new Error(
      `Invalid PDF page count. Expected ${expectedPages}, received ${pages.length}.`,
    );
  }

  /* Exact A3 Dimensions */

  const TARGET_WIDTH = A3_WIDTH * MM_TO_PT;
  const TARGET_HEIGHT = A3_HEIGHT * MM_TO_PT;

  /* Measured Chromium Output Dimensions */

  const SOURCE_PAGE_WIDTH = 1191.12;
  const SOURCE_CONTENT_WIDTH = 1190.25;
  const SOURCE_HEIGHT = 841.92;

  const BOTTOM_TRIM = 0.05;

  for (const page of pages) {
    const { width, height } = page.getSize();

    /* Validate Chromium Page Dimensions */

    if (
      Math.abs(width - SOURCE_PAGE_WIDTH) > 0.05 ||
      Math.abs(height - SOURCE_HEIGHT) > 0.05
    ) {
      throw new Error(
        `Unexpected catalog PDF dimensions: ${width} × ${height} pt.`,
      );
    }

    /* Normalize Content Dimensions */

    const scaleX = TARGET_WIDTH / SOURCE_CONTENT_WIDTH;

    const scaleY = TARGET_HEIGHT / (SOURCE_HEIGHT - BOTTOM_TRIM);

    page.scaleContent(scaleX, scaleY);

    /* Remove Bottom Rendering Gap */

    page.translateContent(0, -BOTTOM_TRIM * scaleY);

    /* Reset Page Position */

    page.resetPosition();

    /* Exact Physical Page Size */

    page.setMediaBox(0, 0, TARGET_WIDTH, TARGET_HEIGHT);

    page.setCropBox(0, 0, TARGET_WIDTH, TARGET_HEIGHT);

    page.setTrimBox(0, 0, TARGET_WIDTH, TARGET_HEIGHT);
  }

  return await document.save({
    useObjectStreams: false,
  });
}

/* =========================
   PRINT BLEED GENERATION
========================= */

async function addCatalogBleed(bytes: Uint8Array): Promise<Uint8Array> {
  const source = await PDFDocument.load(bytes, {
    updateMetadata: false,
  });

  const document = await PDFDocument.load(bytes, {
    updateMetadata: false,
  });

  const BLEED = BLEED_MM * MM_TO_PT;

  /* Small Edge Correction */

  const EDGE = 0.2 * MM_TO_PT;
  const OVERLAP = 0.1;

  /* Embed Original Vector Pages */

  const embeddedPages = await document.embedPages(source.getPages());

  const pages = document.getPages();

  /* =========================
     BLEED REGION CALCULATIONS
  ========================= */

  function getRegions(size: number) {
    return [
      {
        start: 0,
        end: BLEED + EDGE,
        position: BLEED + EDGE * 2,
        scale: -1,
      },
      {
        start: BLEED + EDGE,
        end: BLEED + size - EDGE,
        position: BLEED,
        scale: 1,
      },
      {
        start: BLEED + size - EDGE,
        end: size + BLEED * 2,
        position: BLEED + size * 2 - EDGE * 2,
        scale: -1,
      },
    ];
  }

  for (let index = 0; index < pages.length; index++) {
    const page = pages[index];
    const embedded = embeddedPages[index];

    const { width, height } = page.getSize();

    const totalWidth = width + BLEED * 2;
    const totalHeight = height + BLEED * 2;

    /* =========================
       PHYSICAL PAGE BOXES
    ========================= */

    page.setMediaBox(0, 0, totalWidth, totalHeight);

    page.setCropBox(0, 0, totalWidth, totalHeight);

    page.setBleedBox(0, 0, totalWidth, totalHeight);

    page.setTrimBox(BLEED, BLEED, width, height);

    /* =========================
       POSITION ORIGINAL ARTWORK
    ========================= */

    page.translateContent(BLEED, BLEED);

    page.resetPosition();

    /* =========================
       EXTEND EDGES AND CORNERS
    ========================= */

    const xRegions = getRegions(width);
    const yRegions = getRegions(height);

    for (let x = 0; x < 3; x++) {
      for (let y = 0; y < 3; y++) {
        /* Preserve Original Center */

        if (x === 1 && y === 1) {
          continue;
        }

        const horizontal = xRegions[x];
        const vertical = yRegions[y];

        const clipX = horizontal.start - OVERLAP;

        const clipY = vertical.start - OVERLAP;

        const clipWidth = horizontal.end - horizontal.start + OVERLAP * 2;

        const clipHeight = vertical.end - vertical.start + OVERLAP * 2;

        /* Clip Bleed Region */

        page.pushOperators(
          pushGraphicsState(),

          rectangle(clipX, clipY, clipWidth, clipHeight),

          clip(),

          endPath(),
        );

        /* Reflect Original Vector Content */

        page.drawPage(embedded, {
          x: horizontal.position,
          y: vertical.position,

          xScale: horizontal.scale,
          yScale: vertical.scale,
        });

        page.pushOperators(popGraphicsState());
      }
    }
  }

  /* Preserve Vector Content and Embedded Fonts */

  return await document.save({
    useObjectStreams: false,
  });
}

/* =========================
   CATALOG EXPORT API
========================= */

export async function GET(request: NextRequest) {
  const format = request.nextUrl.searchParams.get("format");

  const pageId = request.nextUrl.searchParams.get("page");

  const includeBleed = request.nextUrl.searchParams.get("bleed") === "1";

  /* =========================
     VALIDATE REQUEST PARAMETERS
  ========================= */

  if (
    (format !== "png" && format !== "pdf") ||
    (pageId !== "1" && pageId !== "2" && pageId !== "all") ||
    (format === "png" && pageId === "all")
  ) {
    return new Response("Invalid export parameters.", {
      status: 400,
    });
  }

  let browser: Browser | undefined;

  try {
    /* =========================
       BROWSER CONFIGURATION
    ========================= */

    browser = await chromium.launch({
      headless: true,
      channel: "chrome",
    });

    const page = await browser.newPage({
      viewport: {
        width: Math.ceil(CSS_WIDTH),
        height: Math.ceil(CSS_HEIGHT * 2),
      },

      deviceScaleFactor: format === "png" ? DEVICE_SCALE : 1,

      colorScheme: "light",
      reducedMotion: "reduce",
    });

    page.setDefaultTimeout(30000);

    await page.emulateMedia({
      media: format === "pdf" ? "print" : "screen",
    });

    /* =========================
       LOAD PRINT DOCUMENT
    ========================= */

    const origin =
      process.env.CATALOG_EXPORT_ORIGIN ||
      `http://localhost:${process.env.PORT || request.nextUrl.port || "3000"}`;

    const printUrl = new URL("/catalog-print", origin);

    const response = await page.goto(printUrl.href, {
      waitUntil: "load",
      timeout: 60000,
    });

    if (!response?.ok()) {
      throw new Error("Unable to load catalog print page.");
    }

    await page.locator("#catalog-print").waitFor({
      state: "visible",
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

    const expectedPages = pageId === "all" ? 2 : 1;

    const actualPages = await page.locator(".catalog-sheet").count();

    if (actualPages !== expectedPages) {
      throw new Error(
        `Invalid catalog page count. Expected ${expectedPages}, received ${actualPages}.`,
      );
    }

    /* =========================
       WAIT FOR FONTS & IMAGES
    ========================= */

    await page.evaluate(async () => {
      const weights = [400, 500, 600, 700, 800, 900];

      /* Load Persian Fonts */

      await Promise.all(
        weights.map(async (weight) => {
          const faces = await document.fonts.load(
            `${weight} 16px IRANYekanX`,
            "آتی هوش بنیان",
          );

          if (
            faces.length === 0 ||
            faces.some((face) => face.status !== "loaded")
          ) {
            throw new Error(`IRANYekanX weight ${weight} failed to load.`);
          }
        }),
      );

      await document.fonts.ready;

      /* =========================
         HTML IMAGES
      ========================= */

      await Promise.all(
        Array.from(document.images).map(async (image) => {
          await image.decode();

          if (!image.naturalWidth || !image.naturalHeight) {
            throw new Error(`Invalid image: ${image.currentSrc}`);
          }
        }),
      );

      /* =========================
         CSS BACKGROUND IMAGES
      ========================= */

      const backgroundUrls = new Set<string>();

      document
        .querySelectorAll(".catalog-sheet, .catalog-sheet *")
        .forEach((element) => {
          const background = getComputedStyle(element).backgroundImage;

          const matches = background.matchAll(/url\(["']?(.*?)["']?\)/g);

          for (const match of matches) {
            if (match[1]) {
              backgroundUrls.add(match[1]);
            }
          }
        });

      await Promise.all(
        Array.from(backgroundUrls).map(async (url) => {
          const image = new Image();

          image.src = url;

          await image.decode();

          if (!image.naturalWidth || !image.naturalHeight) {
            throw new Error(`Invalid background image: ${url}`);
          }
        }),
      );

      /* =========================
         WAIT FOR FINAL LAYOUT
      ========================= */

      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      });
    });

    /* =========================
       FILE NAME
    ========================= */

    const filename =
      pageId === "all"
        ? "AtiHooshBonyan-Catalog"
        : `AtiHooshBonyan-Page-${pageId}`;

    /* =========================
       HIGH RESOLUTION PNG EXPORT
    ========================= */

    if (format === "png") {
      const target = page.locator(`#catalog-page-${pageId}`);

      const image = await target.screenshot({
        type: "png",
        scale: "device",
        animations: "disabled",
        omitBackground: false,
      });

      return new Response(new Uint8Array(image), {
        headers: {
          "Content-Type": "image/png",

          "Content-Disposition": `attachment; filename="${filename}.png"`,

          "Content-Length": String(image.byteLength),

          "Cache-Control": "no-store",
        },
      });
    }

    /* =========================
       VECTOR PDF EXPORT
    ========================= */

    const pdf = await page.pdf({
      width: `${A3_WIDTH}mm`,
      height: `${A3_HEIGHT}mm`,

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

    /* =========================
       NORMALIZE PDF DIMENSIONS
    ========================= */

    const normalizedPDF = await normalizeCatalogPDF(pdf, expectedPages);

    /* =========================
       OPTIONAL PRINT BLEED
    ========================= */

    const finalPDF = includeBleed
      ? await addCatalogBleed(normalizedPDF)
      : normalizedPDF;

    /* =========================
       RETURN FINAL PDF
    ========================= */

    return new Response(new Uint8Array(finalPDF), {
      headers: {
        "Content-Type": "application/pdf",

        "Content-Disposition": `attachment; filename="${filename}.pdf"`,

        "Content-Length": String(finalPDF.byteLength),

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
