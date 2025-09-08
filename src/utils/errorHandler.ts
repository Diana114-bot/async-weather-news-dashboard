export function handleError(source: string, err: any) {
  const message =
    err?.message ||
    (typeof err === "string" ? err : "Unknown error occurred");

  console.error(`[${source}] Error: ${message}`);
}
