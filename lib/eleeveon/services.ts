type RegistryProduct = { id: string; name: string; division?: string; kind?: string };
type Registry = { state: "available" | "unconfigured" | "unavailable"; products: RegistryProduct[] };

export async function loadRegistry(): Promise<Registry> {
  const base = process.env.ELEEVEON_SERVICES_API_URL?.trim();
  if (!base) return { state: "unconfigured", products: [] };
  try {
    const url = new URL(base);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(url.hostname)) throw new Error("HTTPS required");
    const response = await fetch(`${url.toString().replace(/\/$/, "")}/v1/products`, {
      cache: "no-store", signal: AbortSignal.timeout(3500), headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error("Registry unavailable");
    const payload = await response.json();
    if (payload.schemaVersion !== 1 || !Array.isArray(payload.products) || payload.products.length > 500) throw new Error("Invalid registry");
    const products = payload.products.filter((p: unknown): p is RegistryProduct =>
      !!p && typeof p === "object" && "id" in p && typeof p.id === "string" &&
      "name" in p && typeof p.name === "string");
    return { state: "available", products };
  } catch {
    return { state: "unavailable", products: [] };
  }
}
