import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

const A3_WIDTH = 420;
const A3_HEIGHT = 297;

const EXPORT_WIDTH = 4961;
const EXPORT_HEIGHT = 3508;

async function capturePage(id: string): Promise<string> {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Catalog page "${id}" not found.`);
  }

  await document.fonts.ready;

  await Promise.all(
    Array.from(element.querySelectorAll("img")).map(
      (image) => image.decode()
    )
  );

  return toPng(element, {
    pixelRatio: 1,
    canvasWidth: EXPORT_WIDTH,
    canvasHeight: EXPORT_HEIGHT,
    skipAutoScale: true,
  });
}

/* =========================
   EXPORT PNG
========================= */

export async function exportImage(
  id: string,
  filename: string
) {
  const image = await capturePage(id);

  const link = document.createElement("a");

  link.download = `${filename}.png`;
  link.href = image;
  link.click();
}

/* =========================
   EXPORT SINGLE PAGE PDF
========================= */

export async function exportPDF(
  id: string,
  filename: string
) {
  const image = await capturePage(id);

  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [A3_WIDTH, A3_HEIGHT],
    compress: true,
  });

  pdf.addImage(
    image,
    "PNG",
    0,
    0,
    A3_WIDTH,
    A3_HEIGHT
  );

  pdf.save(`${filename}.pdf`);
}

/* =========================
   EXPORT ALL PAGES PDF
========================= */

export async function exportFullPDF(
  ids: string[],
  filename: string
) {
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [A3_WIDTH, A3_HEIGHT],
    compress: true,
  });

  for (let i = 0; i < ids.length; i++) {
    const image = await capturePage(ids[i]);

    if (i > 0) {
      pdf.addPage(
        [A3_WIDTH, A3_HEIGHT],
        "landscape"
      );
    }

    pdf.addImage(
      image,
      "PNG",
      0,
      0,
      A3_WIDTH,
      A3_HEIGHT
    );
  }

  pdf.save(`${filename}.pdf`);
}