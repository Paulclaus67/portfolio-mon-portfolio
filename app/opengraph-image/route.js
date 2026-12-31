import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export async function GET() {
  const [picture, typeface, subtitle] = await Promise.all([
    readFile(join(process.cwd(), "app/partage.jpg")),
    readFile(join(process.cwd(), "app/Quais.otf")),
    readFile(join(process.cwd(), "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf")),
  ]);

  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center",
      paddingTop: 96, color: "#fff6df", fontFamily: "Quais", fontSize: 102,
      backgroundColor: "#001d29",
      backgroundImage: "url(data:image/jpeg;base64," + picture.toString("base64") + ")",
      backgroundSize: "cover", backgroundPosition: "center",
    }}>
      <span>Paul Claus</span>
      <span style={{ fontFamily: "Geist", fontSize: 33, color: "#ffce75" }}>Consultant .NET · Strasbourg</span>
    </div>,
    { ...size, fonts: [{ name: "Quais", data: typeface, weight: 400 }, {name: "Geist", data: subtitle, weight: 400 }] }
  );
}
