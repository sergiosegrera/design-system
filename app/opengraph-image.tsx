import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "a5o: a flat, monochrome design system for React";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const icon = await readFile(join(process.cwd(), "app/icon.svg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 48, background: "#ffffff", color: "#0a0a0a" }}>
        <img alt="" width={220} height={220} src={`data:image/svg+xml;base64,${icon}`} />
        <div style={{ display: "flex", fontSize: 44 }}>A flat, monochrome design system for React</div>
      </div>
    ),
    size,
  );
}
