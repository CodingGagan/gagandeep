import { cacheLife } from "next/cache";

// Cached so the page can be prerendered; refreshed daily.
export default async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
