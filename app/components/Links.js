import { ArrowDown, ArrowUpRight } from "lucide-react";
import { cv } from "../data";

export function LinkLine({ href, children, className = "" }) {
  const local = href.startsWith("#");
  const Icon = local ? ArrowDown : ArrowUpRight;
  return (
    <a className={"line-link " + className} href={href}
      target={local || href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
      {children}<Icon aria-hidden="true" />
    </a>
  );
}

export function CvLink({ children = "Mon CV" }) {
  return <LinkLine href={cv}>{children}</LinkLine>;
}
