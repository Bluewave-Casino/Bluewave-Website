import { cacheLife } from "next/cache";
import { apkUrl } from "./links";

/**
 * Whether the Android file is online. GitHub only makes it once the signing key
 * is there. Until then, and on any problem, Android players get the same steps
 * as on an iPhone instead of a broken button.
 */
export async function hasApk(): Promise<boolean> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300 });

  try {
    const response = await fetch(apkUrl, {
      method: "HEAD",
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
