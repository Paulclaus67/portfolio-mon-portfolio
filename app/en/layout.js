import Document from "../Document";
export { metadata, viewport } from "../Document";

export default function EnglishLayout({ children }) {
  return <Document lang="en">{children}</Document>;
}
