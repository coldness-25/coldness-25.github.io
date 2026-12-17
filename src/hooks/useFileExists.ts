import { useEffect, useState } from "react";

export type FileStatus = "checking" | "yes" | "no";

const checks = new Map<string, Promise<boolean>>();

// A HEAD request only, so the file itself is not downloaded until it is opened.
// The dev server answers missing files with index.html, so an HTML response counts as missing.
function check(url: string) {
  let pending = checks.get(url);
  if (!pending) {
    pending = fetch(url, { method: "HEAD" })
      .then((res) => res.ok && !(res.headers.get("content-type") ?? "").includes("text/html"))
      .catch(() => false);
    checks.set(url, pending);
  }
  return pending;
}

export function useFileExists(url: string | undefined): FileStatus {
  const [status, setStatus] = useState<FileStatus>(url ? "checking" : "no");

  useEffect(() => {
    if (!url) {
      setStatus("no");
      return;
    }
    let live = true;
    check(url).then((ok) => live && setStatus(ok ? "yes" : "no"));
    return () => {
      live = false;
    };
  }, [url]);

  return status;
}
