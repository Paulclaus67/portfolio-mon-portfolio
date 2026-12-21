import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Paul Claus, développeur .NET à Strasbourg";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [picture, typeface] = await Promise.all([
    readFile(join(process.cwd(), "app/partage.jpg")),
    readFile(join(process.cwd(), "app/Quais.otf")),
  ]);

  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", justifyContent: "center",
      paddingTop: 140, color: "#fff6df", fontFamily: "Quais", fontSize: 102,
      backgroundColor: "#001d29",
      backgroundImage: "url(data:image/jpeg;base64," + picture.toString("base64") + ")",
      backgroundSize: "cover", backgroundPosition: "center",
    }}>
      Paul Claus
    </div>,
    { ...size, fonts: [{ name: "Quais", data: typeface, weight: 400 }] }
  );
}
