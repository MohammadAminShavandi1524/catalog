async function downloadFile(
  format: "png" | "pdf",
  page: string,
  filename: string,
) {
  const response = await fetch(
    `/api/catalog-export?format=${format}&page=${page}`,
  );

  if (!response.ok) {
    throw new Error("Catalog export failed.");
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = `${filename}.${format}`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

export async function exportImage(id: string, filename: string) {
  const page = id.replace("catalog-page-", "");

  await downloadFile("png", page, filename);
}

export async function exportPDF(id: string, filename: string) {
  const page = id.replace("catalog-page-", "");

  await downloadFile("pdf", page, filename);
}

export async function exportFullPDF(ids: string[], filename: string) {
  if (
    ids.length !== 2 ||
    ids[0] !== "catalog-page-1" ||
    ids[1] !== "catalog-page-2"
  ) {
    throw new Error("Invalid catalog pages.");
  }

  await downloadFile("pdf", "all", filename);
}
